from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker
from schemas import FavoriteIn, FavoriteOut
from db_models import DBFavorite


DATABASE_URL = "postgresql+psycopg://postgres:postgres@localhost:5432/cards"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(engine)


def get_all_favorites() -> list[FavoriteOut] | None:
    with SessionLocal() as db:
        db_pokemon_favorites = []
        stmt = select(DBFavorite)
        db_entries = db.scalars(stmt).all()
        for db_entry in db_entries:
            db_pokemon_favorites.append(
                FavoriteOut(
                    id=db_entry.id,
                    card_id=db_entry.card_id,
                )
            )

    return db_pokemon_favorites


def add_favorite(new_favorite: FavoriteIn) -> FavoriteOut:
    db_favorite = DBFavorite(card_id=new_favorite.card_id)
    with SessionLocal() as db:
        db.add(db_favorite)
        db.commit()
        db.refresh(db_favorite)
    favorite_out = FavoriteOut(id=db_favorite.id, card_id=db_favorite.card_id)
    return favorite_out


def remove_favorite(card_id: str) -> bool:
    with SessionLocal() as db:
        stmt = select(DBFavorite).where(DBFavorite.card_id == card_id)
        entry = db.scalar(stmt)
        if not entry:
            return False
        db.delete(entry)
        db.commit()
    return True


def get_all_favorites_for_card_id(card_id: str) -> list[FavoriteOut] | None:
    with SessionLocal() as db:
        db_pokemon_favorites = []
        stmt = select(DBFavorite).where(DBFavorite.card_id == card_id)
        db_entries = db.scalars(stmt).all()
        for db_entry in db_entries:
            db_pokemon_favorites.append(
                FavoriteOut(
                    id=db_entry.id,
                    card_id=db_entry.card_id,
                )
            )

    return db_pokemon_favorites
