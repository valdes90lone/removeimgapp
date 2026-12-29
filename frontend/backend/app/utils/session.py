from rembg import new_session
from functools import lru_cache

@lru_cache(maxsize=1)
def get_session():
    return new_session("u2netp")
