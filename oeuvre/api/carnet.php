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

    exit;
}

 $requete = $pdo->query("SELECT titre, note,date_ajout FROM carnet ORDER BY date_ajout DESC");
$articles = $requete->fetchAll(PDO::FETCH_ASSOC);
header("Content-Type: application/json; charset=utf-8");
echo json_encode(["data" => $articles]);