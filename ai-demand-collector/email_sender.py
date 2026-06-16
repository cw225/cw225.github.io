import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.header import Header
import logging
from datetime import datetime


class EmailSender:
    def __init__(self, config):
        self.config = config

    def _send_email(self, subject, html_content):
        try:
            msg = MIMEMultipart('related')
            msg['From'] = Header(self.config.get('sender', self.config.get('sender_email', '')))
            receivers = self.config.get('receivers', self.config.get('recipients', []))
            msg['To'] = ", ".join(receivers)
            msg['Subject'] = Header(subject, 'utf-8')

            html_part = MIMEText(html_content, 'html', 'utf-8')
            msg.attach(html_part)

            smtp_server = self.config.get('smtp_server', 'smtp.qq.com')
            smtp_port = self.config.get('smtp_port', 465)
            smtp_user = self.config.get('smtp_user', self.config.get('sender', ''))
            smtp_password = self.config.get('smtp_password', self.config.get('email_password', ''))

            # Use SSL for port 465 (QQ Mail standard)
            with smtplib.SMTP_SSL(smtp_server, smtp_port, timeout=30) as server:
                server.login(smtp_user, smtp_password)
                server.send_message(msg)

            logging.info("Email sent successfully: " + subject)
            return True
        except Exception as e:
            logging.error("Email send failed: " + str(e))
            return False

    def send_daily_report(self, demands, stats):
        date_str = datetime.now().strftime("%Y年%m月%d日")
        total_demands = len(demands) if demands else 0
        collected_count = stats.get('collected_today', 0)

        sorted_demands = sorted(
            demands, key=lambda d: d.get('occurrence_count', 1), reverse=True
        ) if demands else []

        high_freq = [d for d in sorted_demands if d.get('occurrence_count', 1) >= 3]
        normal = [d for d in sorted_demands if d.get('occurrence_count', 1) < 3]

        if total_demands > 0:
            subject = '【AI需求日报】' + date_str + ' - 发现' + str(total_demands) + '个潜在需求'
        else:
            subject = '【AI需求日报】' + date_str + ' - 采集' + str(collected_count) + '条数据'

        html_content = self._generate_html_content(
            sorted_demands, stats, high_freq, normal, collected_count=collected_count
        )
        return self._send_email(subject, html_content)

    def send_agent_report(self, report_info, stats):
        date_str = datetime.now().strftime("%Y年%m月%d日")
        subject = '【AI需求分析报告】' + date_str + ' - Agent已处理'
        html_content = self._generate_agent_html_content(report_info, stats)
        return self._send_email(subject, html_content)

    def send_error_report(self, error_info):
        try:
            html_content = '''<!DOCTYPE html><html><head><meta charset="UTF-8"><title>错误报告</title></head>
            <body style="font-family: Microsoft YaHei, Arial, sans-serif; padding: 20px; background: #f5f5f5;">
            <div style="max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px;">
            <div style="background: #dc3545; color: white; padding: 20px; text-align: center; border-radius: 8px;">
            <h1>AI需求收集工具错误</h1></div>
            <div style="background: #f8d7da; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <div>时间: ''' + str(error_info.get('time', '未知')) + '''</div>
            <div>错误: ''' + str(error_info.get('error', '未知错误')) + '''</div></div></div></body></html>'''
            subject = '【AI需求收集错误】' + datetime.now().strftime("%Y年%m月%d日")
            return self._send_email(subject, html_content)
        except Exception as e:
            logging.error("Generate error HTML failed: " + str(e))
            return False

    def send_test_email(self):
        try:
            html_content = '''<!DOCTYPE html><html><head><meta charset="UTF-8"><title>测试邮件</title></head>
            <body style="font-family: Microsoft YaHei, Arial, sans-serif; padding: 30px;">
            <h2>测试邮件 - 配置正常</h2>
            <p>AI需求收集工具已准备就绪！</p>
            <p>你将每天收到最新的用户需求情报。</p></body></html>'''
            return self._send_email('AI需求收集工具 - 测试邮件', html_content)
        except Exception as e:
            logging.error("Test email failed: " + str(e))
            return False

    def _generate_html_content(self, demands, stats, high_freq, normal, collected_count=0):
        date_str = datetime.now().strftime("%Y年%m月%d日")
        html = '''<!DOCTYPE html><html><head><meta charset="UTF-8"><title>AI需求日报</title>
        <style>body{font-family:"Microsoft YaHei","微软雅黑",Arial,sans-serif;line-height:1.6;margin:0;padding:20px;background:#f0f2f5;}
        .container{max-width:850px;margin:0 auto;background:#fff;border-radius:12px;box-shadow:0 2px 12px rgba(0,0,0,0.08);overflow:hidden;}
        .header{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);color:white;padding:30px;text-align:center;}
        .header h1{margin:0;font-size:26px;}
        .stats-bar{display:flex;justify-content:space-around;padding:25px;background:#f8f9fa;border-bottom:1px solid #e9ecef;}
        .stat-item{text-align:center;}
        .stat-number{font-size:28px;font-weight:bold;color:#495057;}
        .stat-label{font-size:13px;color:#6c757d;margin-top:4px;}
        .content{padding:25px;}
        .section-title{font-size:20px;color:#212529;margin:15px 0 20px;padding-bottom:8px;border-bottom:2px solid #e9ecef;}
        .demand-item{border:1px solid #e9ecef;border-left:4px solid #667eea;border-radius:8px;margin-bottom:12px;padding:15px;background:#fff;}
        .demand-title{font-size:16px;font-weight:600;color:#212529;line-height:1.4;}
        .badge{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:600;margin-right:6px;}
        .badge-count{background:#e7f1ff;color:#0366d6;}
        .badge-score{background:#d4edda;color:#155724;}
        .badge-platform{background:#f8f9fa;color:#495057;}
        .empty-state{text-align:center;padding:40px 20px;color:#adb5bd;}
        .footer{text-align:center;padding:20px;background:#f8f9fa;color:#6c757d;font-size:12px;border-top:1px solid #e9ecef;}
        .tag-row{margin-top:8px;}</style></head><body><div class="container">
        <div class="header"><h1>AI 需求情报日报</h1><p>''' + date_str + ''' · 全网用户需求趋势洞察</p></div>
        <div class="stats-bar">
        <div class="stat-item"><div class="stat-number">''' + str(len(demands)) + '''</div><div class="stat-label">识别需求</div></div>
        <div class="stat-item"><div class="stat-number">''' + str(collected_count) + '''</div><div class="stat-label">今日采集</div></div>
        <div class="stat-item"><div class="stat-number">''' + str(len(high_freq)) + '''</div><div class="stat-label">高频需求</div></div>
        </div><div class="content">'''

        if high_freq:
            html += '<h2 class="section-title">高频需求(>=3次)</h2>'
            for i, d in enumerate(high_freq[:15], 1):
                html += self._render_demand_item(i, d)
        else:
            html += '<div class="empty-state"><div style="font-size:40px;">' + ''' + '</div><div>今日暂无高频需求(>=3次)</div></div>'

        if normal:
            html += '<h2 class="section-title">全部需求列表</h2>'
            for i, d in enumerate(normal[:25], len(high_freq) + 1):
                html += self._render_demand_item(i, d)

        if not demands:
            html += '<div class="empty-state"><div style="font-size:50px;">' + ''' + '</div><div style="font-size:16px;">今日采集数据正在分析中</div></div>'

        html += '</div><div class="footer"><p>本报告由 AI 需求收集工具自动生成</p><p>数据来源：Bing搜索（知乎、CSDN、贴吧等平台）</p></div></div></body></html>'
        return html

    def _render_demand_item(self, index, demand):
        title = demand.get('original_content', demand.get('normalized_content', '未知需求'))
        if len(title) > 120:
            title = title[:120] + '...'
        count = demand.get('occurrence_count', 1)
        score = demand.get('commercial_score', 0)
        try:
            platforms = eval(demand.get('platforms', '[]')) or []
        except:
            platforms = []
        platforms_str = ', '.join(platforms) if platforms else '全网'
        html = '<div class="demand-item"><div class="demand-title">' + str(index) + '. ' + self._html_escape(title) + '</div><div class="tag-row"><span class="badge badge-count">出现 ' + str(count) + ' 次</span><span class="badge badge-score">评分 {:.1f}</span><span class="badge badge-platform">'.format(score) + self._html_escape(platforms_str) + '</span></div></div>'
        return html

    def _html_escape(self, text):
        if not text:
            return ''
        text = str(text)
        return text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;').replace("'", '&#39;')

    def _generate_agent_html_content(self, report_info, stats):
        date_str = datetime.now().strftime("%Y年%m月%d日")
        top_demands = report_info.get('top_demands', [])
        suggestions = report_info.get('suggestions', [])
        total_input = report_info.get('stats', {}).get('total_input', 0)
        high_value = report_info.get('stats', {}).get('high_value_demands', 0)
        html = '<div class="container"><div class="header"><h1>AI 智能需求分析报告</h1><p>' + date_str + '</p></div>'
        html += '<div class="stats-bar"><div class="stat-item"><div class="stat-number">' + str(total_input) + '</div><div class="stat-label">原始数据</div></div>'
        html += '<div class="stat-item"><div class="stat-number">' + str(high_value) + '</div><div class="stat-label">高价值</div></div>'
        html += '<div class="stat-item"><div class="stat-number">' + str(len(top_demands)) + '</div><div class="stat-label">TOP优先级</div></div>'
        html += '<div class="stat-item"><div class="stat-number">' + str(len(suggestions)) + '</div><div class="stat-label">建议</div></div></div><div class="content">'
        if top_demands:
            html += '<h2 class="section-title">TOP 优先级需求</h2>'
            for i, d in enumerate(top_demands[:8], 1):
                category = d.get('category', '未知')
                html += '<div class="demand-item"><div class="demand-title">' + str(i) + '. ' + self._html_escape(category) + '</div></div>'
        if suggestions:
            html += '<h3>开发建议</h3><ul>'
            for s in suggestions[:10]:
                html += '<li>' + self._html_escape(s) + '</li>'
            html += '</ul>'
        html += '</div><div class="footer">AI需求收集工具</div></div>'
        return html
