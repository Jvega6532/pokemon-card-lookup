from fastapi import FastAPI, HTTPException
from db import (
    get_all_favorites,
    add_favorite,
    remove_favorite,
    get_all_favorites_for_card_id,
)
from schemas import FavoriteIn, FavoriteOut, PokemonCard
from api import pokemon_search, pokemon_card_lookup, pokemon_cards
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

origins = ("http://localhost:5173",)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/cards/random")
async def random_cards():
    return pokemon_cards()


# Search for card name
@app.get("/cards/search/{q}")
async def search_cards(q: str | None) -> list[PokemonCard] | None:
    return pokemon_search(q)


# Get card for specific id
@app.get("/cards/{card_id}")
async def search_by_card_id(card_id: str) -> PokemonCard:
    return pokemon_card_lookup(card_id)


@app.get("/cards/{card_id}/favorites")
async def favorites_for_card(card_id: str):
    return get_all_favorites_for_card_id(card_id)


# get favorites page
@app.get("/favorites")
async def get_favorites():
    return get_all_favorites()


# post to favorites db
@app.post("/favorites")
async def create_favorite(entry: FavoriteIn):
    return add_favorite(entry)


# delet from favorites db
@app.delete("/favorites/{card_id}")
async def delete_favorite(card_id: str):
    validCheck = remove_favorite(card_id)
    if validCheck is True:
        return validCheck
    elif validCheck is False:
        raise HTTPException(status_code=404, detail="Item not found")
