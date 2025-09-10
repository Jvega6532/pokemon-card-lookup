from fastapi import FastAPI, HTTPException
from db import get_all_favorites, add_favorite, remove_favorite
from schemas import FavoriteIn, FavoriteOut

app = FastAPI()


# Search for card name
@app.get("/cards")
async def search_cards(q: str | None):
    return None


# Get card for specific id
@app.get("/cards/{card_id}")
async def search_by_card_id():
    return None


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
