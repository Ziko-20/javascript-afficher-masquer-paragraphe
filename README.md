# Afficher / Masquer

Petite application JavaScript qui permet d'**afficher** ou de **masquer** un paragraphe de texte en cliquant sur un bouton.

## Aperçu

La page contient :

- un titre : « Contrôle d'affichage » ;
- un paragraphe de bienvenue (masqué par défaut au chargement de la page) ;
- deux boutons : **Afficher** et **Masquer**.

## Fonctionnalités

- Masquage automatique du paragraphe au chargement de la page (`window.onload`).
- Bouton **Afficher** : rend le paragraphe visible (`display: block`).
- Bouton **Masquer** : cache le paragraphe (`display: none`).

## Structure du projet

```
.
├── index.html   # Structure de la page (titre, paragraphe, boutons)
├── script.js    # Logique JavaScript (fonctions masq() et aff())
└── README.md
```

## Technologies utilisées

- HTML5
- JavaScript (vanilla), manipulation du DOM
 
## Fonctionnement du code

| Élément | Rôle |
| --- | --- |
| `window.onload = masq` | Appelle `masq()` dès que la page est chargée, ce qui masque le paragraphe. |
| `masq()` | Récupère l'élément `#texte` et applique `style.display = "none"`. |
| `aff()` | Récupère l'élément `#texte` et applique `style.display = "block"`. |

Les boutons du fichier HTML appellent ces fonctions via l'attribut `onclick`.
 

## Auteur

**Zakaria Lemchaouri**

- GitHub : [Ziko-20](https://github.com/Ziko-20)
- Portfolio : [portfolio-zakaria-lemchaouri.vercel.app](https://portfolio-zakaria-lemchaouri.vercel.app)
- LinkedIn : [zakaria-lemchaouri](https://linkedin.com/in/zakaria-lemchaouri)
