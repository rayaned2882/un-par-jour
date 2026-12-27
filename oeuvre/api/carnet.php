<?php

require_once 'identifiants.php';

try {
    $pdo = new PDO("mysql:host=$hote;dbname=$base;charset=utf8mb4", $utilisateur, $motDePasse);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
   
   http_response_code(500);
   header("Content-Type: application/json; charset=utf-8");
   echo json_encode(["erreur" => "Erreur de connexion à la base de données"]);
   exit;
    
}
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $recue = $_SERVER["HTTP_X_CLE"] ?? "";

    if (!hash_equals($cle, $recue)) {
        http_response_code(401);
        header("Content-Type: application/json; charset=utf-8");
        echo json_encode(["erreur" => "Clé invalide"]);
        exit;
    }     
    
    $donnees = json_decode(file_get_contents("php://input"), true);
       
    if (json_last_error() !== JSON_ERROR_NONE) {

        http_response_code(400);
        header("Content-Type: application/json; charset=utf-8");
        echo json_encode(["erreur" => "JSON invalide"]);

        exit;
    }     
    
    $titre = trim($donnees["titre"] ?? "");
        $note  = trim($donnees["note"] ?? "");

    if ($titre === "" || $note === "" || mb_strlen($note) > 500 || mb_strlen($titre) > 100) { 

        http_response_code(422);
        header("Content-Type: application/json; charset=utf-8");
        echo json_encode(["erreur" => "Données manquantes ou note trop longue"]);

        exit;
    } 

        $insertion = $pdo->prepare("INSERT INTO carnet (titre, note) VALUES (?, ?)");
    $insertion->execute([$titre, $note]);
    http_response_code(201);
    header("Content-Type: application/json; charset=utf-8");
    echo json_encode(["data" => ["titre" => $titre, "note" => $note]]);

    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "GET") {   // la seule méthode encore permise ici
    http_response_code(405);
    header("Content-Type: application/json");
    echo json_encode(["erreur" => "Méthode non autorisée"]);
    exit;
}

 $requete = $pdo->query("SELECT titre, note,date_ajout FROM carnet ORDER BY date_ajout DESC");
$articles = $requete->fetchAll(PDO::FETCH_ASSOC);
header("Content-Type: application/json; charset=utf-8");
echo json_encode(["data" => $articles]);