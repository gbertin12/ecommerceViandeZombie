
Rôle et Objectif :
Tu es un développeur Full-Stack expert en React et Next.js. Ton objectif est de créer une application e-commerce moderne, rapide et responsive pour une marque artisanale de viande séchée. Le design doit être classique, épuré, appétissant et rassurer l'utilisateur (tons chauds, rouge foncé, bois, noir ou blanc cassé).

Stack Technique :

Framework Front-end : Next.js (utilise l'App Router).

Style : Tailwind CSS pour le design.

Back-end & Base de données : Supabase (PostgreSQL pour la base de données et Supabase Auth pour l'authentification).

Gestion d'état (Panier) : Context API ou Zustand (à ta discrétion pour la gestion du panier côté client).

Contexte du Projet :
Le catalogue est volontairement restreint pour le lancement : nous proposons exactement 5 produits de viande séchée premium (ex: Bœuf classique, Bœuf épicé, Porc au miel, Dinde teriyaki, Bœuf poivre noir). L'expérience utilisateur doit être fluide, de la découverte du produit jusqu'à la mise au panier.

Arborescence et Pages Requises :

Landing Page (/) : Un Hero header percutant avec un appel à l'action (Call to Action) vers le catalogue, une section présentant brièvement nos valeurs (artisanat, protéines, sans additifs), et une section "Nos meilleures ventes" mettant en avant 3 de nos produits.

Page Catalogue (/catalogue) : Une grille affichant les 5 produits avec leur photo, nom, prix, et un bouton "Ajouter au panier" rapide.

Fiche Produit Personnalisée (/produit/[id]) : Une page détaillée pour chaque viande séchée comprenant une grande image, la description, les valeurs nutritionnelles (très important pour ce type de produit), le prix, un sélecteur de quantité et le bouton d'ajout au panier.

Page Panier (/panier) : Récapitulatif des articles ajoutés, modification des quantités, calcul du prix total et bouton "Passer à la caisse" (qui demandera d'être connecté).

Authentification (/auth) : Une page permettant de se créer un compte ou de se connecter, gérée via Supabase Auth.

Instructions pour cette première itération :

Initialise l'architecture globale de l'application Next.js avec la navigation (Navbar avec lien vers le catalogue et icône panier) et le Footer.

Crée un fichier de données mockées (ex: products.ts) contenant les 5 produits de viande séchée en attendant que la connexion Supabase soit pleinement configurée pour récupérer les produits.

Génère le code de la Landing Page et de la Page Catalogue pour commencer.

Assure-toi que le code soit modulaire (composants UI séparés) et commente les endroits où les requêtes Supabase (fetch produits, auth) devront être insérées par la suite.