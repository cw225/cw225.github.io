#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""数据采集器 - 使用 requests + Bing 搜索抓取真实用户需求"""

import os
import time
import logging
import random
from datetime import datetime
from urllib.parse import urlparse

import requests
from bs4 import BeautifulSoup


class DataCollector:
    def __init__(self, db):
        self.db = db
        self.base_dir = os.path.dirname(os.path.abspath(__file__))
        self._collected_count = 0
        self._seen_titles = set()

    def _build_headers(self):
        return {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
            'Accept-Encoding': 'gzip, deflate',
        }

    def _extract_from_html(self, html_content):
        soup = BeautifulSoup(html_content, 'html.parser')
        results = []
        container = soup.find('ol', id='b_results')
        if not container:
            return results
        for li in container.find_all('li', class_='b_algo'):
            h2 = li.find('h2')
            if not h2:
                continue
            title = h2.get_text(strip=True)
            if not title or len(title) < 10:
                continue
            ad_keywords = ['广告', '推广', '代理', '招商', '加盟']
            if any(kw in title for kw in ad_keywords):
                continue
            if title in self._seen_titles:
                continue
            a = h2.find('a', href=True)
            if not a:
                continue
            url = a.get('href', '')
            if not url.startswith('http'):
                continue
            summary = ''
            p_elem = li.find('p', class_='b_caption') or li.find('p', class_='b_snippet')
            if p_elem:
                summary = p_elem.get_text(strip=True)
            self._seen_titles.add(title)
            results.append(dict(title=title, summary=summary, url=url))
        return results

    def collect_bing(self, keywords, delay=3):
        count = 0
        platform = 'bing_search'
        headers = self._build_headers()
        for keyword in keywords:
            try:
                logging.info('  搜索: ' + keyword)
                q = keyword.replace(' ', '+')
                url = 'https://www.bing.com/search?q=' + q + '&cc=cn&setlang=zh-CN&mkt=zh-CN'
                resp = requests.get(url, headers=headers, timeout=15)
                resp.encoding = 'utf-8'
                results = self._extract_from_html(resp.text)
                saved = 0
                for item in results:
                    content = item['title']
                    if item.get('summary'):
                        content = content + ' | ' + item['summary']
                    content = content[:500]
                    try:
                        author = urlparse(item['url']).netloc or platform
                    except Exception:
                        author = platform
                    self.db.add_raw_data(
                        platform=platform,
                        content=content,
                        author=author,
                        publish_date=datetime.now().strftime('%Y-%m-%d %H:%M:%S')
                    )
                    self._collected_count += 1
                    count += 1
                    saved += 1
                logging.info('    提取 ' + str(len(results)) + ' 条, 有效 ' + str(saved) + ' 条, 累计 ' + str(self._collected_count) + ' 条')
                sleep_time = random.uniform(3, 5)
                time.sleep(sleep_time)
            except Exception as e:
                logging.warning('    搜索失败: ' + str(e))
                time.sleep(random.uniform(3, 5))
                continue
        return count

    def collect_all(self, config):
        logging.info('开始数据采集（requests + Bing搜索）')
        self._collected_count = 0
        self._seen_titles.clear()
        platforms = config.get('platforms', '')
        for p_name, p_config in platforms.items():
            if not p_config.get('enabled', False):
                continue
            keywords = p_config.get('keywords', '')
            delay = p_config.get('delay', 3)
            logging.info('[' + p_name + '] 共 ' + str(len(keywords)) + ' 个关键词')
            if p_name in ('baidu_search', 'bing_search'):
                n = self.collect_bing(keywords, delay)
                logging.info('  -> 采集完成，共 ' + str(n) + ' 条')
            else:
                logging.info('  -> 跳过（仅支持 bing_search）')
        logging.info('采集完成，累计 ' + str(self._collected_count) + ' 条数据')
        return self._collected_count
