import logging

from fastapi import HTTPException
from fastapi.responses import JSONResponse

logger = logging.getLogger("portfolio")


async def http_exception_handler(request, exc: HTTPException):
    logger.warning("HTTP %s on %s: %s", exc.status_code,
                   request.url.path, exc.detail)
    return JSONResponse(status_code=exc.status_code, content={"status": "error", "detail": exc.detail})


async def unhandled_exception_handler(request, _exc: Exception):
    logger.exception("Unhandled error on %s: %s", request.url.path, _exc)
    return JSONResponse(status_code=500, content={"status": "error", "detail": "Internal server error"})
