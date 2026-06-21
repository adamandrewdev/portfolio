import os
from core.infrastructure.llm_handlers import OpenAIModels, AnthropicModels
from typing import TypedDict, Literal
from langgraph.graph import StateGraph, START, END
from langchain_core.messages import HumanMessage, SystemMessage
from .state import AgentState
from .prompts import Prompts
from dotenv import load_dotenv, find_dotenv

load_dotenv(find_dotenv(), override=False)


ALLOWED_TOOLS = ["llm_invoke", "useful_fact", "joke"]


class ChatAgent:

    def __init__(self):
        self.llm_gpt41 = OpenAIModels().get_model("gpt-4.1")
        self.llm_sonnet46 = AnthropicModels().get_model("claude-sonnet-4-6")
        self.llm = self.llm_sonnet46

    def _node_validate_input(self, state: AgentState) -> AgentState:
        input = state.get("input", "Hello")
        trigger_word = state.get("trigger_word", "please")
        prompt = Prompts.validate_input.format(
            **{"input": input, "trigger_word": trigger_word})
        response = self.llm.invoke(prompt)
        valid = False
        if isinstance(response.content, str):
            valid = response.content.lower().strip() in ["true"]
        if isinstance(response.content, bool):
            valid = response.content is True
        return {**state, "valid": valid}

    def _node_compose_response(self, state: AgentState) -> AgentState:
        messages = [
            SystemMessage(content="You are a helpful assistant."),
            HumanMessage(content=state["input"]),
        ]
        response = self.llm.invoke(messages)
        return {**state, "result": response.content}

    def _node_failover(self, state: AgentState) -> AgentState:
        return {**state, "error": "An error occurred during graph execution"}

    def build_graph(self):
        graph = StateGraph(AgentState)
        graph.add_node("validate", self._node_validate_input)
        graph.add_node("compose_response", self._node_compose_response)
        graph.add_node("failover", self._node_failover)
        graph.set_entry_point("validate")
        graph.add_conditional_edges(
            "validate",
            lambda state: "compose_response" if state["valid"] else "failover",
        )
        graph.add_edge("compose_response", END)
        graph.add_edge("failover", END)

        return graph

    def run_agent(self, input_text):
        graph = self.build_graph()
        compiled_graph = graph.compile()
        initial_state = {
            "input": input_text,
            "valid": False,
            "messages": [],
            "result": "",
            "error": ""
        }
        response_out = compiled_graph.invoke(initial_state)["result"]
        return response_out
