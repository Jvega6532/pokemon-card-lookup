DROP TABLE IF EXISTS card;

CREATE TABLE card(
    id SERIAL PRIMARY KEY,
    card_id VARCHAR(255) NOT NULL
);

INSERT INTO card(card_id)
VALUES
    ('g1-1'),
    ('xy1-1'),
    ('swsh4-25');
