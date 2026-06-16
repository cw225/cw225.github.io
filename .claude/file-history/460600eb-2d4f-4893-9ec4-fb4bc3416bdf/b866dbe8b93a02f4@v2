#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Agent基类
"""

from abc import ABC, abstractmethod
import logging
from typing import Dict, List, Any
from dataclasses import dataclass

@dataclass
class ProcessingResult:
    """处理结果"""
    success: bool
    data: Any
    message: str
    confidence: float = 0.0  # 置信度 0-1
    metadata: Dict = None

class BaseAgent(ABC):
    """Agent基类"""

    def __init__(self, name: str):
        self.name = name
        self.logger = logging.getLogger(f"Agent.{name}")

    @abstractmethod
    def process(self, input_data: Any) -> ProcessingResult:
        """处理数据"""
        pass

    def log(self, message: str, level: str = "info"):
        """记录日志"""
        getattr(self.logger, level)(message)