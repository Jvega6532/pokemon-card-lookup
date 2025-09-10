from pydantic import BaseModel


class FavoriteIn(BaseModel):
    card_id: str


class FavoriteOut(FavoriteIn):
    id: int


class PokemonCard(BaseModel):
    card_id: str
    pokemon_name: str
    production_total: int
    small_image: str
    large_image: str
