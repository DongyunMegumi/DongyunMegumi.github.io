# -*- coding: utf-8 -*-
"""静态预览 public 目录，并支持 HTTP Range。

hexo server 会 watch source 并重写 public，覆盖 build-portfolio.cjs 的产物，
所以预览构建结果必须用这个纯静态服务。另外 python 自带的 SimpleHTTPRequestHandler
不支持 Range，视频拖不动进度条、要整段下完才播，这里补上。

用法：python serve-public.py <目录> <端口>
"""
import http.server
import os
import re
import socketserver
import sys

os.chdir(sys.argv[1] if len(sys.argv) > 1 else '.')
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 4100
RANGE = re.compile(r'bytes=(\d*)-(\d*)')


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send_head(self):
        path = self.translate_path(self.path)
        header = self.headers.get('Range')
        if header is None or os.path.isdir(path) or not os.path.isfile(path):
            return super().send_head()
        match = RANGE.match(header.strip())
        if not match:
            return super().send_head()
        size = os.path.getsize(path)
        start = int(match.group(1)) if match.group(1) else 0
        end = int(match.group(2)) if match.group(2) else size - 1
        end = min(end, size - 1)
        if start > end or start >= size:
            self.send_error(416, 'Requested Range Not Satisfiable')
            return None
        handle = open(path, 'rb')
        handle.seek(start)
        self._range = (start, end)
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(end - start + 1))
        self.end_headers()
        return handle

    def copyfile(self, source, outputfile):
        bounds = getattr(self, '_range', None)
        if bounds is None:
            return super().copyfile(source, outputfile)
        remaining = bounds[1] - bounds[0] + 1
        while remaining > 0:
            chunk = source.read(min(65536, remaining))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)

    def end_headers(self):
        if not getattr(self, '_range', None):
            self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def do_GET(self):
        self._range = None
        super().do_GET()


socketserver.TCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(('127.0.0.1', PORT), Handler) as httpd:
    httpd.daemon_threads = True
    print('serving', os.getcwd(), 'on', PORT, flush=True)
    httpd.serve_forever()
