from typing import List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import asyncio

app = FastAPI(title="Task Manager API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TaskSchema(BaseModel):
    id: int
    title: str
    is_completed: bool
    priority: str

FAKE_TASKS = [
    TaskSchema(id=1, title="Настроить Axios клиент", is_completed=True, priority="high"),
    TaskSchema(id=2, title="Описать Discriminated Union", is_completed=True, priority="medium"),
    TaskSchema(id=3, title="Связать Zustand с UI", is_completed=False, priority="high"),
]

@app.get("/api/tasks", response_model=List[TaskSchema])
async def get_tasks(simulate_error: bool = False):
    await asyncio.sleep(1.2)

    if simulate_error:
        raise HTTPException(status_code=500, detail="Искусственная ошибка сервера FastAPI")

    return FAKE_TASKS
