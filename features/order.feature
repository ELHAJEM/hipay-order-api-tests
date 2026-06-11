# language: fr

# ======================================================
# Fonctionnalité : API Order HiPay
#
# Objectif :
# Valider les comportements critiques de l API Order.
#
# Couverture :
# - création d une commande valide ;
# - authentification absente ;
# - idempotence ;
# - validation du contrat API.
# ======================================================

Fonctionnalité: API Order HiPay

  Contexte:
    Étant donné un marchand authentifié valide
    Et un terminal actif existe

  @smoke @critical @payment
  Scénario: Créer une commande de paiement valide
    Étant donné une requête de paiement valide
    Quand le marchand soumet la commande
    Alors l API retourne le code HTTP 201
    Et un identifiant de transaction est retourné
    Et le statut de la transaction est AUTHORIZED
    Et le montant retourné correspond à la requête
    Et la devise retournée correspond à la requête
    Et la réponse respecte le contrat API

  @security @critical
  Scénario: Soumettre une commande sans authentification
    Étant donné une requête de paiement valide
    Quand la commande est soumise sans authentification
    Alors l API retourne le code HTTP 401
    Et aucune transaction n est créée

  @idempotence @critical
  Scénario: Soumettre deux fois la même commande
    Étant donné une requête idempotente valide
    Quand la même commande est soumise deux fois
    Alors une seule transaction doit exister

  @contract @critical
  Scénario: Valider le contrat de réponse de l API Order
    Étant donné une requête de paiement valide
    Quand le marchand soumet la commande
    Alors la réponse respecte le contrat API
