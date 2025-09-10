from pydantic import BaseModel


class FavoriteIn(BaseModel):
    card_id: str


class FavoriteOut(FavoriteIn):
    id: int
