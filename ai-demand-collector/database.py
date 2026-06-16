import sqlite3
import os
import time
from datetime import datetime
import logging

class Database:
    def __init__(self, db_path):
        self.db_path = db_path
        self.ensure_db_exists()
        self.init_tables()

    def _connect(self):
        max_retries = 5
        for i in range(max_retries):
            try:
                conn = sqlite3.connect(self.db_path, timeout=30.0)
                conn.execute('PRAGMA busy_timeout = 30000')
                conn.execute('PRAGMA journal_mode = WAL')
                conn.execute('PRAGMA synchronous = NORMAL')
                return conn
            except Exception as e:
                if i < max_retries - 1:
                    time.sleep(0.5 * (i + 1))
                else:
                    raise

    def ensure_db_exists(self):
        db_dir = os.path.dirname(self.db_path)
        if db_dir:
            os.makedirs(db_dir, exist_ok=True)

    def init_tables(self):
        conn = self._connect()
        cursor = conn.cursor()

        cursor.execute('''
            CREATE TABLE IF NOT EXISTS raw_data (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                platform TEXT,
                content TEXT,
                author TEXT,
                publish_date TEXT,
                collected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

        cursor.execute('''
            CREATE TABLE IF NOT EXISTS demands (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                normalized_content TEXT,
                original_content TEXT,
                occurrence_count INTEGER DEFAULT 1,
                commercial_score REAL DEFAULT 0,
                first_occurrence TEXT,
                last_occurrence TEXT,
                platforms TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

        cursor.execute('''
            CREATE TABLE IF NOT EXISTS demand_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                demand_id INTEGER,
                platform TEXT,
                source_content TEXT,
                recorded_time DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ''')

        cursor.execute('''
            CREATE TABLE IF NOT EXISTS logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                level TEXT,
                message TEXT,
                module TEXT,
                create_time DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ''')

        conn.commit()
        conn.close()

    def add_raw_data(self, platform, content, author=None, publish_date=None):
        conn = self._connect()
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO raw_data (platform, content, author, publish_date)
            VALUES (?, ?, ?, ?)
        ''', (platform, content, author, publish_date))
        conn.commit()
        conn.close()

    def get_raw_data(self, platform=None, limit=100):
        conn = self._connect()
        cursor = conn.cursor()
        if platform:
            cursor.execute('SELECT * FROM raw_data WHERE platform = ? ORDER BY id DESC LIMIT ?',
                         (platform, limit))
        else:
            cursor.execute('SELECT * FROM raw_data ORDER BY id DESC LIMIT ?', (limit,))
        columns = [desc[0] for desc in cursor.description]
        results = [dict(zip(columns, row)) for row in cursor.fetchall()]
        conn.close()
        return results

    def add_demand(self, normalized_content, original_content, platform, score=0):
        conn = self._connect()
        cursor = conn.cursor()
        cursor.execute('SELECT id, occurrence_count, platforms FROM demands WHERE normalized_content = ?',
                      (normalized_content,))
        result = cursor.fetchone()

        if result:
            demand_id, count, platforms = result
            new_count = count + 1
            new_platforms = self._update_platforms(platforms, platform)
            cursor.execute('''
                UPDATE demands SET occurrence_count = ?, last_occurrence = ?,
                platforms = ?, commercial_score = MAX(commercial_score, ?) WHERE id = ?
            ''', (new_count, datetime.now().strftime('%Y-%m-%d %H:%M:%S'), new_platforms, score, demand_id))
            cursor.execute('INSERT INTO demand_history (demand_id, platform, source_content) VALUES (?, ?, ?)',
                          (demand_id, platform, original_content))
        else:
            now = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            cursor.execute('''
                INSERT INTO demands (normalized_content, original_content, first_occurrence,
                last_occurrence, platforms, commercial_score) VALUES (?, ?, ?, ?, ?, ?)
            ''', (normalized_content, original_content, now, now, platform, score))
            demand_id = cursor.lastrowid
            cursor.execute('INSERT INTO demand_history (demand_id, platform, source_content) VALUES (?, ?, ?)',
                          (demand_id, platform, original_content))

        conn.commit()
        conn.close()

    def get_repeated_demands(self, min_count=10):
        conn = self._connect()
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM demands WHERE occurrence_count >= ? ORDER BY occurrence_count DESC',
                      (min_count,))
        columns = [desc[0] for desc in cursor.description]
        results = [dict(zip(columns, row)) for row in cursor.fetchall()]
        conn.close()
        return results

    def _update_platforms(self, platforms_str, new_platform):
        try:
            platforms = eval(platforms_str) if platforms_str else []
            if new_platform not in platforms:
                platforms.append(new_platform)
            return str(platforms)
        except:
            return str([new_platform])

    def get_daily_stats(self):
        conn = self._connect()
        cursor = conn.cursor()
        today = datetime.now().date()
        cursor.execute('SELECT COUNT(*) FROM raw_data WHERE DATE(collected_at) = ?', (today,))
        collected_today = cursor.fetchone()[0]
        cursor.execute('SELECT COUNT(*) FROM demands WHERE DATE(last_occurrence) = ?', (today,))
        demands_today = cursor.fetchone()[0]
        conn.close()
        return {'collected_today': collected_today, 'demands_today': demands_today}
