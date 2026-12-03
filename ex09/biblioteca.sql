
-- EX09 - Base de Dados de uma Biblioteca

-- Tabela de autores
CREATE TABLE IF NOT EXISTS authors (
    id INTEGER PRIMARY KEY,
    nome TEXT NOT NULL
);

-- Tabela de categorias
CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY,
    nome TEXT NOT NULL
);

-- Tabela de livros
CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL,
    author_id INTEGER,
    category_id INTEGER,
    FOREIGN KEY (author_id) REFERENCES authors(id),
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Inserir autores
INSERT INTO authors (id, nome) VALUES
(1, 'Guillem Balague'),
(2, 'Zlatan Ibrahimovic'),
(3, 'Luca Caioli');

-- Inserir categorias
INSERT INTO categories (id, nome) VALUES
(1, 'Biografia'),
(2, 'Futebol'),
(3, 'Desporto');

-- Inserir livros
INSERT INTO books (id, titulo, author_id, category_id) VALUES
(1, 'Cristiano Ronaldo', 1, 1),
(2, 'I Am Zlatan Ibrahimovic', 2, 1),
(3, 'Messi', 3, 1);

-- Consultar os dados
SELECT * FROM authors;
SELECT * FROM categories;
SELECT * FROM books;
