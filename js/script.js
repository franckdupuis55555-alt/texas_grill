
// ==================================
// TEXAS GRILLZ - CARTE DES PRODUITS
// ==================================


const produits = [

    // GRILLADES BBQ

    {
        nom: "1/2 Poulet Texan",
        categorie: "grillades",
        description: "Demi-poulet mariné et caramélisé au barbecue avec sa sauce maison.",
        prix: "5 000 FCFA",
        image: "images/demi-poulet.jpg"
    },
    {
        nom: "Poulet Texan Entier",
        categorie: "grillades",
        description: "Poulet entier grillé au barbecue.",
        prix: "8 500 - 9 000 FCFA",
        image: "images/poulet-entier.jpg"
    },
    {
        nom: "Côtes de Porc",
        categorie: "grillades",
        description: "Côtes de porc grillées avec sauce barbecue.",
        prix: "9 000 - 12 000 FCFA",
        image: "images/cote-porc.jpg"
    },
    {
        nom: "Filet de Bœuf",
        categorie: "grillades",
        description: "Filet de bœuf grillé, cuisson au choix.",
        prix: "11 000 - 13 000 FCFA",
        image: "images/filet-boeuf.jpg"
    },
    {
        nom: "Ribs Ô Ribs",
        categorie: "grillades",
        description: "Travers de porc tendres à la sauce barbecue.",
        prix: "11 000 - 13 000 FCFA",
        image: "images/ribss.jpg"
    },

    // BURGERS

    {
        nom: "Texas Crunchy",
        categorie: "burgers",
        description: "Burger généreux au cheddar, bacon et œuf, servi avec frites.",
        prix: "6 000 - 10 000 FCFA",
        image: "images/texas-crunchy.jpg"
    },
    {
        nom: "Burger Cheese",
        categorie: "burgers",
        description: "Burger au bœuf, fromage, légumes et sauce spéciale.",
        prix: "6 000 FCFA",
        image: "images/burger.jpg"
    },
    {
        nom: "Juicy Maxwell",
        categorie: "burgers",
        description: "Burger au cheddar, omelette et bacon.",
        prix: "6 000 - 10 000 FCFA",
        image: "images/juicy-maxwell.jpg"
    },
    {
        nom: "Le Grand Canyon",
        categorie: "burgers",
        description: "Double steak haché et double cheddar.",
        prix: "10 000 FCFA",
        image: "images/grand-canyon.jpg"
    },
    {
        nom: "Double Crunchy",
        categorie: "burgers",
        description: "Burger double avec fromage fondant.",
        prix: "10 000 FCFA",
        image: "images/double-crunchy.jpg"
    },
    {
        nom: "Dirty Burger",
        categorie: "burgers",
        description: "Burger généreux au filet de bœuf, œuf et fromage.",
        prix: "12 000 FCFA",
        image: "images/dirty-burger.jpg"
    },
    {
        nom: "Predator",
        categorie: "burgers",
        description: "Burger spécial de la maison.",
        prix: "À partir de 19 000 FCFA",
        image: "images/predator.jpg"
    },

    // MIX GRILL

    {
        nom: "Mix Grill Bœuf / Poulet",
        categorie: "mix-grill",
        description: "Assortiment de viandes grillées au barbecue.",
        prix: "35 000 FCFA",
        image: "images/mix_grill_boeuf_poulet.JPEG"
    },
    {
        nom: "Mix Grill Bœuf / Poulet / Porc",
        categorie: "mix-grill",
        description: "Assortiment de bœuf, poulet et porc grillés.",
        prix: "50 000 FCFA",
        image: "images/mix_grill_porc.JPEG"
    },
    {
        nom: "Mix Grill Royal",
        categorie: "mix-grill",
        description: "Assortiment de viandes grillées et gambas.",
        prix: "65 000 - 70 000 FCFA",
        image: "images/mix_grill_royal.JPEG"
    },

    // BROCHETTES

    {
        nom: "Brochette de Bœuf",
        categorie: "brochettes",
        description: "Brochette de filet de bœuf grillée.",
        prix: "2 000 - 2 500 FCFA",
        image: "images/brochette_boeuf.JPEG"
    },
    {
        nom: "Brochette de Poulet",
        categorie: "brochettes",
        description: "Brochette de poulet grillée.",
        prix: "2 000 - 2 500 FCFA",
        image: "images/brochette_poulet.JPEG"
    },

    // PLATS

    {
        nom: "Frite Fromage",
        categorie: "plats",
        description: "Frites accompagnées de fromage.",
        prix: "10 000 FCFA",
        image: "images/frite-fromage.jpg"
    },
    {
        nom: "Steak Tagliatelles",
        categorie: "plats",
        description: "Tagliatelles accompagnées de steak grillé.",
        prix: "12 000 - 14 000 FCFA",
        image: "images/tagliatelle-steak.jpg"
    },
    {
        nom: "Gambas Tagliatelles",
        categorie: "plats",
        description: "Tagliatelles accompagnées de gambas.",
        prix: "18 000 - 19 000 FCFA",
        image: "images/tagliatelle-gambas.jpg"
    },
    {
        nom: "Gambas",
        categorie: "plats",
        description: "Gambas préparées à la maison.",
        prix: "18 000 FCFA",
        image: "images/gambas.JPEG"
    },
    {
        nom: "Surf 'N Turf",
        categorie: "plats",
        description: "Association de viande et de fruits de mer.",
        prix: "20 000 FCFA",
        image: "images/surf_n_turf.JPEG"
    },

    // GARNITURES

    {
        nom: "Alloco",
        categorie: "garnitures",
        description: "Bananes plantain frites.",
        prix: "1 000 - 1 500 FCFA",
        image: "images/alloco.JPEG"
    },
    {
        nom: "Frites",
        categorie: "garnitures",
        description: "Pommes de terre frites.",
        prix: "1 000 - 1 500 FCFA",
        image: "images/frites.JPEG"
    },
    {
        nom: "Attiéké",
        categorie: "garnitures",
        description: "Accompagnement traditionnel à base de manioc.",
        prix: "1 000 FCFA",
        image: "images/attieke.JPEG"
    },
    {
        nom: "Salade",
        categorie: "garnitures",
        description: "Salade fraîche.",
        prix: "3 000 FCFA",
        image: "images/salade.JPEG"
    },
    {
        nom: "Tagliatelles",
        categorie: "garnitures",
        description: "Pâtes tagliatelles.",
        prix: "3 000 FCFA",
        image: "images/tagliatelles.JPEG"
    },
    {
        nom: "Purée de pommes de terre",
        categorie: "garnitures",
        description: "Purée de pommes de terre.",
        prix: "3 000 FCFA",
        image: "images/puree.JPEG"
    },
    {
        nom: "Pommes sautées",
        categorie: "garnitures",
        description: "Pommes de terre sautées.",
        prix: "3 000 FCFA",
        image: "images/pommes_sautees.JPEG"
    },


    // BOISSONS : COCKTAILS

    {
        nom: "Mojito",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus de citron vert, feuilles de menthe, cassonade et rhum blanc.",
        prix: "6 000 FCFA",
        image: "images/mojito.jpg"
    },
    {
        nom: "Mojito sans alcool",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus de citron vert, feuilles de menthe, cassonade et Sprite.",
        prix: "5 000 FCFA",
        image: "images/mojito_sans_alcool.jpg"
    },
    {
        nom: "Mojito Fraise / Kiwi",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Mojito au fruit de votre choix.",
        prix: "6 500 FCFA",
        image: "images/mojito_fraise.jpg"
    },
    {
        nom: "Pina Colada",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus d'ananas, purée de coco, crème fraîche, lait et rhum.",
        prix: "6 000 FCFA",
        image: "images/pina_colada.jpg"
    },
    {
        nom: "Pina Colada sans alcool",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus d'ananas, purée de coco, crème fraîche, lait et sirop de canne.",
        prix: "5 000 FCFA",
        image: "images/pina_colada_sans_alcool.jpg"
    },
    {
        nom: "Margarita",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Tequila, Cointreau ou triple sec et citron.",
        prix: "6 000 FCFA",
        image: "images/margarita.jpg"
    },
    {
        nom: "Kamikaze",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Martini blanc, vodka et citron.",
        prix: "6 000 FCFA",
        image: "images/kamikaze.jpg"
    },
    {
        nom: "Malibu Sunrise",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Malibu, jus d'ananas, sirop de grenadine et rhum.",
        prix: "6 000 FCFA",
        image: "images/malibu_sunrise.jpg"
    },
    {
        nom: "Tequila Sunrise",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Tequila, jus d'orange, sirop de grenadine.",
        prix: "6 000 FCFA",
        image: "images/tequila_sunrise.jpg"
    },
    {
        nom: "Sex on the Beach",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus d'ananas ou orange, sirop de pêche, cassis et vodka.",
        prix: "6 000 FCFA",
        image: "images/sex_on_the_beach.jpg"
    },
    {
        nom: "Cranberry Colada",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Crème de cranberry, purée de coco, sirop de canne, lait, crème fraîche et rhum.",
        prix: "5 000 FCFA",
        image: "images/cranberry_colada.jpg"
    },
    {
        nom: "Paradis sur Terre",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Bailey's, liqueur de curaçao et rhum.",
        prix: "7 000 FCFA",
        image: "images/paradis-sur-terre.jpg"
    },
    {
        nom: "Merveille",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jack Daniel's et miel.",
        prix: "7 000 FCFA",
        image: "images/merveille.jpg"
    },
    {
        nom: "Texas Fire",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Gingembre, miel, citron, sirop de grenadine et vodka.",
        prix: "6 000 - 7 000 FCFA",
        image: "images/texas-fire.jpg"
    },
    {
        nom: "Texas Blue",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Purée de coco, jus d'ananas, sirop de pop-corn et curaçao.",
        prix: "6 000 - 7 000 FCFA",
        image: "images/texas-blue.jpg"
    },
    {
        nom: "Bora Bora",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus de passion, jus d'ananas et sirop de grenadine.",
        prix: "5 000 - 6 000 FCFA",
        image: "images/bora_bora.jpg"
    },
    {
        nom: "Passion Love",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus de passion, jus d'orange et sirop de pêche.",
        prix: "5 000 - 6 000 FCFA",
        image: "images/passion-love.jpg"
    },
    {
        nom: "Extrême Love",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus de passion, purée de coco, crème fraîche et sirop de grenadine.",
        prix: "5 000 - 6 000 FCFA",
        image: "images/extreme-love.jpg"
    },
    {
        nom: "L'Or",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus de passion, jus d'ananas et sirop de menthe.",
        prix: "5 000 - 6 000 FCFA",
        image: "images/lor.jpg"
    },
    {
        nom: "Dinguerie",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Spécialité du chef à découvrir.",
        prix: "6 000 - 7 000 FCFA",
        image: "images/dinguerie.jpg"
    },
    {
        nom: "Sex on the Beach sans alcool",
        categorie: "boissons",
        sousCategorie: "cocktails",
        description: "Jus d'ananas ou orange, sirop de pêche, cassis et cranberry.",
        prix: "5 000 FCFA",
        image: "images/sex-on-the-beach-sans-alcool.jpg"
    },
 
     // BIÈRES

    {
        nom: "Bière blonde",
        categorie: "boissons",
        sousCategorie: "bieres",
        description: "Desperados, Heineken, Beaufort, Castel, Budweiser, Chill, Racine, Malta, Tequila ou Ivoire.",
        prix: "1 500 FCFA",
        image: "images/bieres_blondes.jpg"
    },
    {
        nom: "Bière brune",
        categorie: "boissons",
        sousCategorie: "bieres",
        description: "Malta Guinness.",
        prix: "1 500 FCFA",
        image: "images/bieres_brune.jpg"
    },
    {
        nom: "Guinness 33 cl",
        categorie: "boissons",
        sousCategorie: "bieres",
        description: "Bière Guinness en bouteille de 33 cl.",
        prix: "1 500 FCFA",
        image: "images/guinness_33.jpg"
    },
    {
        nom: "Guinness 65 cl",
        categorie: "boissons",
        sousCategorie: "bieres",
        description: "Bière Guinness en bouteille de 65 cl.",
        prix: "2 000 FCFA",
        image: "images/guinness_65.jpg"
    },

    // APÉRITIFS ET SPIRITUEUX

    {
        nom: "Martini",
        categorie: "boissons",
        sousCategorie: "aperitifs",
        description: "Martini rouge ou blanc.",
        prix: "4 000 FCFA",
        image: "images/martini.jpg"
    },
    {
        nom: "Get 27",
        categorie: "boissons",
        sousCategorie: "aperitifs",
        description: "Liqueur Get 27.",
        prix: "5 000 FCFA",
        image: "images/get_27.jpg"
    },
    {
        nom: "Bailey's",
        categorie: "boissons",
        sousCategorie: "aperitifs",
        description: "Liqueur Bailey's.",
        prix: "5 000 FCFA",
        image: "images/baileys.jpg"
    },
    {
        nom: "Porto",
        categorie: "boissons",
        sousCategorie: "aperitifs",
        description: "Vin de Porto.",
        prix: "4 000 FCFA",
        image: "images/porto.jpg"
    },
    {
        nom: "Rhum",
        categorie: "boissons",
        sousCategorie: "aperitifs",
        description: "Saint James ambré, Bacardi Oro ou Bacardi Blanca.",
        prix: "4 000 - 6 000 FCFA",
        image: "images/Rhum.jpg"
    },
    {
        nom: "Gin",
        categorie: "boissons",
        sousCategorie: "aperitifs",
        description: "Tanqueray ou Gordon's Bombay.",
        prix: "4 000 - 6 000 FCFA",
        image: "images/Gin.jpg"
    },
    {
        nom: "Vodka",
        categorie: "boissons",
        sousCategorie: "aperitifs",
        description: "Absolut ou Grey Goose.",
        prix: "5 000 - 7 000 FCFA",
        image: "images/vodka.jpg"
    },
    {
        nom: "Cognac et liqueurs",
        categorie: "boissons",
        sousCategorie: "aperitifs",
        description: "Grand Marnier, Cointreau ou Hennessy.",
        prix: "4 000 - 7 000 FCFA",
        image: "images/cognac_Liqueurs.jpg"
    },

    // VINS

    {
        nom: "Vin au verre",
        categorie: "boissons",
        sousCategorie: "vins",
        description: "Vin rouge, rosé ou blanc.",
        prix: "4 000 FCFA",
        image: "images/verre_au_vin.jpg"
    },
    {
        nom: "Bouteille de vin",
        categorie: "boissons",
        sousCategorie: "vins",
        description: "Vin rouge, rosé ou blanc.",
        prix: "À partir de 14 000 FCFA",
        image: "images/bouteille_de_vin.jpg"
    },


];

// AFFICHER LES PRODUITS

const listePlats = document.getElementById("liste-plats");

function afficherProduits(categorie = "tous", sousCategorie = null) {

    listePlats.innerHTML = "";

    const resultat = produits.filter(produit => {
        const correspondCategorie =
            categorie === "tous" || produit.categorie === categorie;
        const correspondSousCategorie =
            categorie !== "boissons" || produit.sousCategorie === sousCategorie;

        return correspondCategorie && correspondSousCategorie;
    });

    resultat.forEach(produit => {

        const carte = document.createElement("article");

        carte.innerHTML = `
            <img
                src="${produit.image}"
                alt="${produit.nom}"
                loading="lazy"
            >

            <div class="produit-infos">
                <h3>${produit.nom}</h3>

                <p>${produit.description}</p>

                <strong>${produit.prix}</strong>
            </div>
        `;

        listePlats.appendChild(carte);

    });
}


// FILTRER LES CATÉGORIES

const boutonsFiltres = document.querySelectorAll(".filtres-principaux .filtre");
const filtresBoissons = document.getElementById("filtres-boissons");
const boutonsSousFiltres = filtresBoissons.querySelectorAll(".filtre");
let sousCategorieBoissons = "cocktails";

boutonsFiltres.forEach(bouton => {

    bouton.addEventListener("click", () => {

        boutonsFiltres.forEach(btn => {
            btn.classList.remove("actif");
        });

        bouton.classList.add("actif");

        const categorie = bouton.dataset.categorie;

        filtresBoissons.hidden = categorie !== "boissons";
        afficherProduits(
            categorie,
            categorie === "boissons" ? sousCategorieBoissons : null
        );

    });

});

// FILTRER LES SOUS-CATÉGORIES DE BOISSONS

boutonsSousFiltres.forEach(bouton => {

    bouton.addEventListener("click", () => {

        boutonsSousFiltres.forEach(btn => {
            btn.classList.remove("actif");
        });

        bouton.classList.add("actif");
        sousCategorieBoissons = bouton.dataset.sousCategorie;

        afficherProduits("boissons", sousCategorieBoissons);

    });

});

// MENU DE NAVIGATION MOBILE

const boutonMenu = document.querySelector(".menu-toggle");
const navigationPrincipale = document.getElementById("navigation-principale");

function fermerMenuNavigation() {
    boutonMenu.setAttribute("aria-expanded", "false");
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu de navigation");
    navigationPrincipale.classList.remove("ouverte");
}

boutonMenu.addEventListener("click", () => {

    const menuEstOuvert = boutonMenu.getAttribute("aria-expanded") === "true";

    boutonMenu.setAttribute("aria-expanded", String(!menuEstOuvert));
    boutonMenu.setAttribute(
        "aria-label",
        menuEstOuvert ? "Ouvrir le menu de navigation" : "Fermer le menu de navigation"
    );
    navigationPrincipale.classList.toggle("ouverte", !menuEstOuvert);

});

navigationPrincipale.querySelectorAll("a").forEach(lien => {
    lien.addEventListener("click", fermerMenuNavigation);
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        fermerMenuNavigation();
    }
});


// AFFICHAGE INITIAL

afficherProduits("grillades");


/* ==========================
   LIGHTBOX GALERIE
========================== */

const lightbox = document.getElementById("lightbox");

const imageAgrandie = document.getElementById("image-agrandie");

const fermerLightbox = document.getElementById("fermer-lightbox");
// AGRANDIR LES PHOTOS DES PLATS

listePlats.addEventListener("click", evenement => {

    const image = evenement.target.closest("img");

    if (!image) return;

    imageAgrandie.src = image.src;
    imageAgrandie.alt = image.alt;

    lightbox.classList.add("active");

});

// Ouvrir une photo au clic

document.querySelectorAll(".galerie-item img").forEach(image => {

    image.addEventListener("click", () => {

        imageAgrandie.src = image.src;

        imageAgrandie.alt = image.alt;

        lightbox.classList.add("active");

    });

});

// Fermer avec le bouton

fermerLightbox.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

// Fermer en cliquant en dehors de la photo

lightbox.addEventListener("click", evenement => {

    if (evenement.target === lightbox) {
        lightbox.classList.remove("active");
    }

});

// Fermer avec la touche Echap

document.addEventListener("keydown", evenement => {

    if (evenement.key === "Escape") {

        lightbox.classList.remove("active");
        fermerMenuNavigation();

    }

});
