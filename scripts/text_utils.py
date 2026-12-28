#!/usr/bin/env python3
"""Shared text cleanup utilities for AI World Tracker (stdlib only)."""
import html
import re

_ARXIV_PREFIX_RE = re.compile(
    r"^\s*arXiv:\S+\s+Announce\s+Type:\s*[^:]+:\s*",
    re.IGNORECASE,
)

_LATEX_SYMBOLS = [
    (r"\\%", "%"),
    (r"\\&", "&"),
    (r"\\_", "_"),
    (r"\\!", ""),
    (r"\\,", " "),
    (r"\\;", " "),
    (r"\\:", " "),
    (r"\\quad", " "),
    (r"\\qquad", " "),
    (r"\\times", "×"),
    (r"\\cdot", "·"),
    (r"\\cdots", "…"),
    (r"\\dots", "…"),
    (r"\\ldots", "…"),
    (r"\\leq?", "≤"),
    (r"\\geq?", "≥"),
    (r"\\neq", "≠"),
    (r"\\approx", "≈"),
    (r"\\sim", "∼"),
    (r"\\pm", "±"),
    (r"\\infty", "∞"),
    (r"\\rightarrow", "→"),
    (r"\\to\b", "→"),
    (r"\\leftarrow", "←"),
    (r"\\alpha", "α"),
    (r"\\beta", "β"),
    (r"\\gamma", "γ"),
    (r"\\delta", "δ"),
    (r"\\epsilon", "ε"),
    (r"\\varepsilon", "ε"),
    (r"\\eta", "η"),
    (r"\\theta", "θ"),
    (r"\\lambda", "λ"),
    (r"\\mu", "μ"),
    (r"\\nu", "ν"),
    (r"\\pi", "π"),
    (r"\\rho", "ρ"),
    (r"\\sigma", "σ"),
    (r"\\tau", "τ"),
    (r"\\phi", "φ"),
    (r"\\varphi", "φ"),
    (r"\\omega", "ω"),
    (r"\\Gamma", "Γ"),
    (r"\\Delta", "Δ"),
    (r"\\Theta", "Θ"),
    (r"\\Lambda", "Λ"),
    (r"\\Sigma", "Σ"),
    (r"\\Phi", "Φ"),
    (r"\\Omega", "Ω"),
    (r"\\ell", "ℓ"),
]

_WRAPPER_CMDS = (
    r"\\(?:mathbf|mathrm|mathit|mathsf|mathtt|mathbb|mathcal|textbf|textit|textrm|text|emph|operatorname)\{([^{}]+)\}"
)


def _simplify_math(expr: str) -> str:
    s = expr.strip()
    # Unwrap \frac{a}{b} -> a/b
    for _ in range(3):
        s_new = re.sub(r"\\frac\{([^{}]+)\}\{([^{}]+)\}", r"\1/\2", s)
        s_new = re.sub(r"\\sqrt\{([^{}]+)\}", r"√(\1)", s_new)
        s_new = re.sub(_WRAPPER_CMDS, r"\1", s_new)
        if s_new == s:
            break
        s = s_new
    for pattern, repl in _LATEX_SYMBOLS:
        s = re.sub(pattern, repl, s)
    # Remove simple grouping braces left behind (e.g. _{3,3} -> _3,3)
    s = re.sub(r"\{([^{}]+)\}", r"\1", s)
    return re.sub(r"\s+", " ", s).strip()


def strip_latex(text: str, aggressive: bool = False) -> str:
    """Simplify inline LaTeX math without mangling currency like '$15,000'."""
    if not text:
        return ""
    s = text
    # Handle \( ... \) and \[ ... \]
    s = re.sub(r"\\\((.+?)\\\)", lambda m: _simplify_math(m.group(1)), s)
    s = re.sub(r"\\\[(.+?)\\\]", lambda m: _simplify_math(m.group(1)), s)
    # Handle escaped percent outside delimiters (e.g. 67\%)
    s = re.sub(r"\\%", "%", s)

    def _replace_dollar(match: re.Match) -> str:
        inner = match.group(1)
        if aggressive:
            # In arXiv sources, avoid matching genuine money spans (contains ' in ', ' to ', commas+words)
            if re.search(r"^\d[\d,]*(?:\.\d+)?\s+(?:billion|million|thousand|in|as|per|and|or|to|from)\b", inner, re.I):
                return match.group(0)
            if len(inner) <= 60 and not inner.startswith(" ") and not inner.endswith(" "):
                return _simplify_math(inner)
            return match.group(0)
        # Non-arXiv: only unwrap when inner clearly contains LaTeX syntax
        if "\\" in inner or "^" in inner or "_" in inner:
            return _simplify_math(inner)
        return match.group(0)

    s = re.sub(r"\$([^$\n]{1,80})\$", _replace_dollar, s)
    # Also unwrap any standalone \mathbf{...} etc. left un-delimited
    for _ in range(2):
        s_new = re.sub(_WRAPPER_CMDS, r"\1", s)
        if s_new == s:
            break
        s = s_new
    return s


def clean_text(raw: str, is_arxiv: bool = False) -> str:
    """Strip HTML, arXiv boilerplate, and inline LaTeX, normalizing whitespace."""
    if not raw:
        return ""
    s = re.sub(r"<[^>]+>", " ", str(raw))
    s = html.unescape(s)
    s = re.sub(r"\s+", " ", s).strip()
    s = _ARXIV_PREFIX_RE.sub("", s)
    if not is_arxiv and re.search(r"arXiv:\d", str(raw)):
        is_arxiv = True
    s = strip_latex(s, aggressive=is_arxiv)
    return re.sub(r"\s+", " ", s).strip()


# "AI" is matched case-sensitively; ambiguous words (agent, Gemini, robot) are left out on purpose.
_AI_CASED_RE = re.compile(r"\bAIs?\b|\bA\.I\.|\bLLMs?\b|\bGPT\b|\bAGI\b|\bxAI\b|\bClaude\b|\bGrok\b")
_AI_PHRASE_RE = re.compile(
    r"\b(?:artificial intelligence|superintelligence|machine learning|deep learning|neural networks?|"
    r"(?:large )?language models?|generative|chatbots?|chatgpt|openai|anthropic|deepmind|copilot|"
    r"deepfakes?|vibe cod(?:ers?|ing))\b",
    re.IGNORECASE,
)


def is_ai_related(text: str) -> bool:
    """True when the text explicitly mentions AI; used for general-interest feeds."""
    return bool(_AI_CASED_RE.search(text or "") or _AI_PHRASE_RE.search(text or ""))
