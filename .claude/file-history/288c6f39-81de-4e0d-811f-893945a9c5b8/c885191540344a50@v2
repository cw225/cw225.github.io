#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
邮件发送器 - 简化版本
"""

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.header import Header
import logging
from datetime import datetime

class EmailSender:
    def __init__(self, config):
        self.config = config

    def send_test_email(self):
        """发送测试邮件"""
        try:
            msg = MIMEMultipart()
            msg['From'] = Header(self.config['sender_email'])
            msg['To'] = ", ".join(self.config['recipients'])
            msg['Subject'] = Header('AI需求收集工具 - 测试邮件', 'utf-8')

            content = """
            <html>
            <body>
                <h2>测试邮件</h2>
                <p>如果您收到这封邮件，说明邮件发送功能配置正确。</p>
                <p>AI需求收集工具已准备就绪！</p>
            </body>
            </html>
            """

            msg.attach(MIMEText(content, 'html', 'utf-8'))

            with smtplib.SMTP(self.config['smtp_server'], self.config['smtp_port']) as server:
                server.starttls()
                server.login(self.config['sender_email'], self.config['email_password'])
                server.send_message(msg)

            logging.info("测试邮件发送成功")
            return True

        except Exception as e:
            logging.error(f"测试邮件发送失败: {e}")
            return False

if __name__ == '__main__':
    pass