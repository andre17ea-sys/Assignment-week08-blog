
CREATE TABLE IF NOT EXISTS realms (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,  
    name VARCHAR(255) NOT NULL,                       
    description TEXT                                  
);

CREATE TABLE IF NOT EXISTS comments (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,  
    title VARCHAR(255) NOT NULL,                      
    description TEXT NOT NULL,                        
    realm_id INT REFERENCES realms(id)               
);


INSERT INTO realms (name, description) VALUES 
('Neverland', 'A magical land with fairies and pirates.'),
('Wonderland', 'A strange and whimsical world.'),
('Atlantis', 'A lost underwater city.'),
('Valhalla', 'The majestic hall of warriors.');


INSERT INTO comments (title, description, realm_id) VALUES
('Alice', 'I love this place!', 2),
('Peter', 'So magical!', 1),
('Mermaid', 'Underwater adventures!', 3);

SELECT * FROM realms;
SELECT * FROM comments;
