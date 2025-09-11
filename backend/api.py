import requests
from schemas import PokemonCard

api_key = "8292acc6-330a-4cb9-beb4-6c9969fb2391"
base_url = "https://api.pokemontcg.io/v2/cards"
headers = {"X-Api-Key": api_key}


def pokemon_card_lookup(card_id):
    formatted_url = f"{base_url}/{card_id}"
    response = requests.get(formatted_url, headers=headers)
    data = response.json()["data"]
    formatted_card = PokemonCard(
        card_id=data["id"],
        pokemon_name=data["name"],
        production_total=data["set"]["printedTotal"],
        small_image=data["images"]["small"],
        large_image=data["images"]["large"],
    )
    return formatted_card


def pokemon_cards():
    search_results = []
    url = f"{base_url}?page=1&pageSize=12"
    response = requests.get(url, headers=headers)
    data = response.json()["data"]
    if response.status_code == 200:
        for card in data:
            search_results.append(
                PokemonCard(
                    card_id=card["id"],
                    pokemon_name=card["name"],
                    production_total=card["set"]["printedTotal"],
                    small_image=card["images"]["small"],
                    large_image=card["images"]["large"],
                )
            )
        return search_results
    else:
        return None


def pokemon_search(pokemon_search):
    search_results = []
    formatted_url = f"{base_url}?q=name:{pokemon_search}*"
    response = requests.get(formatted_url, headers=headers)
    data = response.json()["data"]
    if response.status_code == 200:
        for card in data:
            search_results.append(
                PokemonCard(
                    card_id=card["id"],
                    pokemon_name=card["name"],
                    production_total=card["set"]["printedTotal"],
                    small_image=card["images"]["small"],
                    large_image=card["images"]["large"],
                )
            )

        return search_results
    else:
        return None
