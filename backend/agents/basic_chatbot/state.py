from typing import TypedDict, Optional, Any, List


class AgentState:
    input: Optional[Any]
    valid: bool
    messages: List
    result: str
    error: str
