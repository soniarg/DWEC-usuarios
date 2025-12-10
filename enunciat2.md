**Examen DI 1a Avaluació**

**Durada:** 2 hores
**Recursos Permesos:** Postman (o eina similar), documentació oficial de les tecnologies utilitzades
**Objectiu:** Construir una aplicació web completa que inclogui backend amb Node.js i Express, usant MySQL com a base de dades, contenidor de Docker per a l'entorn de desenvolupament i frontend amb Vue.js i Axios.

### Context:

Imagina que estàs desenvolupant una aplicació de **gestió de tasques** per a un equip de treball. Cada tasca té un **títol**, una **descripció**, una **data de creació**, una **data límit** i un **estat** (pendent, en curs, finalitzat). Els usuaris poden afegir, editar, eliminar i consultar tasques. El sistema també ha de mostrar les tasques de manera ordenada per data de creació i permetre canviar l'estat d'una tasca.

### Part 1: Backend

**Requisits:**

1. **Crear un servidor Express en Node.js**:

   * Configura un servidor express en una aplicació Node.js.
   * El servidor ha d'escoltar en el port `3000`.

2. **Base de dades MySQL**:

   * Crea una base de dades anomenada `gestio_tasques_db` en MySQL.
   * Crea una taula `tasques` amb les següents columnes:

     * `id` (INT, Auto Increment, Clau Primària)
     * `titol` (VARCHAR(255))
     * `descripcio` (TEXT)
     * `data_creacio` (DATE)
     * `data_limit` (DATE)
     * `estat` (ENUM('pendent', 'en curs', 'finalitzat'))

3. **API RESTful**:

   * Implementa els següents endpoints en l'API amb Express:

     * `GET /tasques`: Obtenir totes les tasques, ordenades per `data_creacio` (de més recent a més antic).
     * `POST /tasques`: Afegir una nova tasca amb els següents camps: `titol`, `descripcio`, `data_limit`, `estat`.
     * `GET /tasques/:id`: Obtenir una tasca específica per `id`.
     * `PUT /tasques/:id`: Actualitzar una tasca (títol, descripció, data límit o estat).
     * `DELETE /tasques/:id`: Eliminar una tasca per `id`.

4. **Dockerització**:

   * Crear un fitxer `docker-compose.yml` per a iniciar el contenidor de MySQL. La base de dades MySQL ha de ser accessible pel servidor Node.js i s'ha de crear en alçar el contenidor per primera vegada.

5. **Proves amb Postman**:

   * Utilitza Postman o una eina similar per fer proves a tots els endpoints de l'API. Per exemple, envia peticions `GET`, `POST`, `PUT`, `DELETE` i comprova que la base de dades MySQL es modifica correctament.

### Part 2: Frontend

**Requisits:**

1. **Crear un projecte Vue.js**:

   * Inicia un projecte amb Vue.js utilitzant Vue CLI.
   * Afegeix un formulari per afegir tasques. El formulari ha de tenir els següents camps:

     * `titol` (String)
     * `descripcio` (String)
     * `data_limit` (Date)
     * `estat` (Enum amb les opcions: 'pendent', 'en curs', 'finalitzat').

2. **Llistar les tasques**:

   * Crea una vista on es mostrin totes les tasques. Per a cada tasca, mostreu:

     * `titol`, `descripcio`, `data_creacio`, `data_limit` i `estat`.
   * Les tasques han de ser ordenades per `data_creacio` (de més recent a més antic).

3. **Integrar Axios**:

   * Utilitza Axios per fer peticions HTTP al teu backend:

     * **GET**: Obtenir totes les tasques.
     * **POST**: Crear una nova tasca mitjançant el formulari.
     * **PUT**: Actualitzar una tasca existent (per exemple, per canviar l'estat de la tasca).
     * **DELETE**: Eliminar una tasca existent.

4. **Interacció amb l'usuari**:

   * Quan es cree, s'edite o s'elimine una tasca, actualitza la llista de tasques automàticament (sense necessitat de recarregar la pàgina).
   * Mostra missatges d'èxit o error després de cada operació (per exemple, afegir tasca amb èxit, error en el servidor, etc.).

### Part 3: Entrega

1. **Codi Font**:

   * Codi complet del backend (Node.js + Express).
   * Dockerfile i docker-compose.yml.
   * Codi complet del frontend (Vue.js + Axios).

2. **Proves**:

   * Un arxiu o enllaç on es pugui veure com han fet les proves amb Postman, amb captures de pantalla o enregistraments que mostrin els resultats de les peticions.

### Valoració

1. **Backend (50%)**:

   * Correcta configuració de l'API i interacció amb la base de dades.
   * Funció de Dockerització completada correctament.

2. **Frontend (40%)**:

   * Funcionament adequat del formulari i la llista de tasques.
   * Correcta integració d'Axios i actualització automàtica de la UI.

3. **Proves (10%)**:

   * Proves completades i documentades amb Postman o eina similar.