import logging
import numpy as np
from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import JSONResponse

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get("/health")
async def health():
    logger.info("Health check")
    return JSONResponse(status_code=200, content={"status": "ok"})


@router.get("/api/random_number")
async def get_rand():
    try:
        random_number = np.random.randint(0, 100)
        logger.info("Generated random number: %s", random_number)
        return JSONResponse(status_code=200, content={"data": random_number, "status": "ok"})
    except Exception as exc:
        logger.exception("Failed to generate random number")
        raise HTTPException(
            status_code=500, detail="Failed to generate random number") from exc
