# CSC 317 — Group Project Repository

## Project Goal — Full‑Stack Scope

* **Front‑End:** HTML, CSS, and Front‑End JavaScript for the UI.
* **Back‑End:** Ubuntu VM running Node.js/Express with a PostgreSQL database for the exoplanets and the users.
* **State & Auth:** Active authentication against the database with BCrypt, session/state management with JWT and Local Storage, and data retrieval/manipulation that is presented in the UI.

## Setup Instructions

1. **Setting up the Files**
   Clone the repository to your machine using the URL to get all of the files locally.

2. **Setting up the Database**
    Get PostgreSQL running on your machine and run the following command:
    ```
    psql -U $DB_USER -W -d $DB_NAME < backup.sql
    ```
    If needed, append localhost to the front:
    ```
    psql -h localhost -U $DB_USER -W -d $DB_NAME < backup.sql
    ```
    Once done, the entire 6000 exoplanets and users table should be available to run in the backend.

3. **Running the Site**
   The website runs through a **Node.js + Express** web server.

   After setting up the database run:

   ```
   npm init -y
   npm install express
   node server.js
   ```

---

## Database Organization

**Table "public.exoplanets"**
|     Column      |       Type       | Collation | Nullable | Default |
|-----------------|------------------|-----------|----------|---------|
| pl_name         | text             |           | not null |         |
| hostname        | text             |           | not null |         | 
| hd_name         | text             |           |          |         | 
| hip_name        | text             |           |          |         | 
| tic_id          | text             |           |          |         | 
| sy_snum         | integer          |           |          |         |
| sy_pnum         | integer          |           |          |         |
| sy_mnum         | integer          |           |          |         |
| discoverymethod | method           |           |          |         |
| disc_year       | integer          |           |          |         |
| disc_pubdate    | text             |           | not null |         |
| disc_facility   | text             |           | not null |         |
| disc_telescope  | text             |           | not null |         |
| disc_instrument | text             |           | not null |         |
| pl_controv_flag | boolean          |           |          |         |
| pl_orbper       | double precision |           |          |         |
| pl_orbsmax      | double precision |           |          |         |
| pl_angsep       | double precision |           |          |         |
| pl_rade         | double precision |           |          |         |
| pl_radj         | double precision |           |          |         |
| pl_bmasse       | double precision |           |          |         |
| pl_bmassj       | double precision |           |          |         |
| pl_dens         | double precision |           |          |         |
| pl_orbeccen     | double precision |           |          |         |
| pl_insol        | double precision |           |          |         |
| pl_eqt          | double precision |           |          |         |
| pl_orbincl      | double precision |           |          |         |
| pl_tranmid      | double precision |           |          |         |
| pl_imppar       | double precision |           |          |         |
| pl_trandep      | double precision |           |          |         |
| pl_trandur      | double precision |           |          |         |
| pl_ratdor       | double precision |           |          |         |
| pl_ratror       | double precision |           |          |         |
| pl_occdep       | double precision |           |          |         |
| pl_orbtper      | double precision |           |          |         |
| pl_orblper      | double precision |           |          |         |
| pl_rvamp        | double precision |           |          |         |
| pl_projobliq    | double precision |           |          |         |
| pl_trueobliq    | double precision |           |          |         |
| st_spectype     | text             |           |          |         |
| st_teff         | double precision |           |          |         |
| st_rad          | double precision |           |          |         |
| st_mass         | double precision |           |          |         |
| st_met          | double precision |           |          |         |
| st_metratio     | text             |           |          |         |
| st_lum          | double precision |           |          |         |
| st_lum          | double precision |           |          |         |
| st_logg         | double precision |           |          |         |
| st_age          | double precision |           |          |         |
| st_dens         | double precision |           |          |         |
| st_vsin         | double precision |           |          |         |
| st_rotp         | double precision |           |          |         |
| st_radv         | double precision |           |          |         |
| rastr           | text             |           |          |         |
| ra              | double precision |           |          |         |
| decstr          | text             |           |          |         |
| dec             | double precision |           |          |         |
| glat            | double precision |           |          |         |
| glon            | double precision |           |          |         |
| elat            | double precision |           |          |         |
| elon            | double precision |           |          |         |
| sy_pm           | double precision |           |          |         |
| sy_pmra         | double precision |           |          |         |
| sy_pmdec        | double precision |           |          |         |
| sy_dist         | double precision |           |          |         |
| sy_plx          | double precision |           |          |         |
| sy_bmag         | double precision |           |          |         |
| sy_vmag         | double precision |           |          |         |
| sy_jmag         | double precision |           |          |         |
| sy_hmag         | double precision |           |          |         |
| sy_kmag         | double precision |           |          |         |
| sy_umag         | double precision |           |          |         |
| sy_gmag         | double precision |           |          |         |
| sy_rmag         | double precision |           |          |         |
| sy_imag         | double precision |           |          |         |
| sy_zmag         | double precision |           |          |         |
| sy_w1mag        | double precision |           |          |         |
| sy_w2mag        | double precision |           |          |         |
| sy_w3mag        | double precision |           |          |         |
| sy_w4mag        | double precision |           |          |         |
| sy_gaiamag      | double precision |           |          |         |
| sy_icmag        | double precision |           |          |         |
| sy_tmag         | double precision |           |          |         |
| sy_kepmag       | double precision |           |          |         |

Indexes: "exoplanets_pkey" PRIMARY KEY, btree (pl_name)

---

**Table "public.users"**
|    Column    |  Type  | Collation | Nullable |   Default    |
|--------------|--------|-----------|----------|--------------|
| username     | text   |           | not null |              |
| email        | text   |           | not null |              |
| password     | text   |           | not null |              |
| phone_number | text   |           | not null |              |
| graphs       | text[] |           |          | '{}'::text[] |