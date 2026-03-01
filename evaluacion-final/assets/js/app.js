/**
 * Evaluación Final M4 (según PDF)
 * Endpoint: https://jsonplaceholder.typicode.com/users  [oai_citation:2‡Evaluación Final Módulo 4.pdf](sediment://file_00000000847c71f5b74906b66ebb30a1)
 *
 * Requisitos clave:
 * - El constructor debe pedir la data mediante XMLHttpRequest y almacenarla dentro de la clase.  [oai_citation:3‡Evaluación Final Módulo 4.pdf](sediment://file_00000000847c71f5b74906b66ebb30a1)
 * - Métodos solicitados:  [oai_citation:4‡Evaluación Final Módulo 4.pdf](sediment://file_00000000847c71f5b74906b66ebb30a1)
 *   1) Listar nombres de todos los usuarios
 *   2) Pedir nombre por prompt y mostrar username + correo
 *   3) Pedir nombre por prompt y listar dirección (todos los campos)
 *   4) Pedir nombre por prompt y listar info avanzada (tel, web, compañía todos los campos)
 *   5) Listar compañías + catchphrase
 *   6) Listar nombres ordenados alfabéticamente
 * - Crear un botón HTML para llamar a cada método.  [oai_citation:5‡Evaluación Final Módulo 4.pdf](sediment://file_00000000847c71f5b74906b66ebb30a1)
 */

/* ========= Helpers de UI ========= */
const out = document.querySelector("#out");
const statusEl = document.querySelector("#status");

function setStatus(msg) {
  statusEl.textContent = `Estado: ${msg}`;
}

function setOut(msg) {
  out.textContent = msg;
}

function clearOut() {
  setOut("Salida limpia ✅");
}

/* =========================================================
   Clase que administra usuarios (XHR en constructor)
   ========================================================= */
class UsersService {
  constructor(baseUrl = "https://jsonplaceholder.typicode.com/users") {
    this.baseUrl = baseUrl;
    this.users = [];      // aquí guardamos la data para uso posterior
    this.error = null;

    /**
     * El constructor no puede ser async.
     * Solución limpia: creamos una "promesa de preparación".
     * Todos los métodos hacen: await this.ready;
     */
    this.ready = new Promise((resolve, reject) => {
      console.log("🌐 [XHR] Iniciando solicitud a:", this.baseUrl);

      const xhr = new XMLHttpRequest();
      xhr.open("GET", this.baseUrl, true);

      xhr.onreadystatechange = () => {
        if (xhr.readyState !== 4) return;

        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const data = JSON.parse(xhr.responseText);
            this.users = data;

            console.log("✅ [XHR] Usuarios cargados:", this.users.length);
            resolve(this.users);
          } catch (e) {
            this.error = e;
            reject(new Error("Error parseando JSON de usuarios"));
          }
        } else {
          this.error = new Error(`Error HTTP: ${xhr.status}`);
          reject(this.error);
        }
      };

      xhr.onerror = () => {
        this.error = new Error("Error de red (XHR)");
        reject(this.error);
      };

      xhr.send();
    });
  }

  /* ========= Utilidad: buscar usuario por nombre (case-insensitive) ========= */
  async buscarPorNombrePrompt() {
    await this.ready;

    const input = prompt("Ingrese el nombre del usuario (name):");
    if (input === null) return null; // cancelado
    const nombre = input.trim().toLowerCase();

    if (!nombre) {
      console.warn("⚠️ Nombre vacío");
      return null;
    }

    const user = this.users.find(u => u.name.toLowerCase() === nombre);

    if (!user) {
      console.warn(`⚠️ No se encontró usuario con nombre: "${input}"`);
      return null;
    }

    return user;
  }

  /* =========================================================
     1) Listar nombres de todos los usuarios
     ========================================================= */
  async listarNombres() {
    await this.ready;

    const nombres = this.users.map(u => u.name);
    console.log("=== NOMBRES DE USUARIOS ===");
    console.table(nombres);

    return nombres;
  }

  /* =========================================================
     2) Prompt nombre -> info básica (username + correo)
     ========================================================= */
  async mostrarInfoBasicaPorNombre() {
    const user = await this.buscarPorNombrePrompt();
    if (!user) return null;

    const basico = {
      name: user.name,
      username: user.username,
      email: user.email
    };

    console.log("=== INFO BÁSICA ===");
    console.table(basico);

    return basico;
  }

  /* =========================================================
     3) Prompt nombre -> dirección (todos los campos)
     address: street, suite, city, zipcode, geo(lat,lng)
     ========================================================= */
  async mostrarDireccionPorNombre() {
    const user = await this.buscarPorNombrePrompt();
    if (!user) return null;

    const address = user.address;
    // “todos los campos” incluye geo
    const direccion = {
      street: address.street,
      suite: address.suite,
      city: address.city,
      zipcode: address.zipcode,
      geo_lat: address.geo?.lat,
      geo_lng: address.geo?.lng
    };

    console.log("=== DIRECCIÓN (COMPLETA) ===");
    console.table(direccion);

    return { name: user.name, address: direccion };
  }

  /* =========================================================
     4) Prompt nombre -> info avanzada
     (tel, web, compañía todos los campos)
     company: name, catchPhrase, bs
     ========================================================= */
  async mostrarInfoAvanzadaPorNombre() {
    const user = await this.buscarPorNombrePrompt();
    if (!user) return null;

    const avanzada = {
      name: user.name,
      phone: user.phone,
      website: user.website,
      company_name: user.company?.name,
      company_catchPhrase: user.company?.catchPhrase,
      company_bs: user.company?.bs
    };

    console.log("=== INFO AVANZADA ===");
    console.table(avanzada);

    return avanzada;
  }

  /* =========================================================
     5) Listar compañías junto a su catchphrase
     ========================================================= */
  async listarCompaniasYCatchphrase() {
    await this.ready;

    const lista = this.users.map(u => ({
      company: u.company?.name,
      catchPhrase: u.company?.catchPhrase
    }));

    console.log("=== COMPAÑÍAS + CATCHPHRASE ===");
    console.table(lista);

    return lista;
  }

  /* =========================================================
     6) Listar nombres ordenados alfabéticamente
     ========================================================= */
  async listarNombresOrdenadosAZ() {
    await this.ready;

    const nombresOrdenados = this.users
      .map(u => u.name)
      .slice()
      .sort((a, b) => a.localeCompare(b));

    console.log("=== NOMBRES (A–Z) ===");
    console.table(nombresOrdenados);

    return nombresOrdenados;
  }
}

/* =========================================================
   Instancia + wiring de botones
   ========================================================= */
const service = new UsersService();

(async () => {
  try {
    setStatus("cargando usuarios con XHR…");
    await service.ready;
    setStatus("usuarios cargados ✅ (listo)");
    setOut("Usuarios cargados ✅\nUsa los botones y revisa la consola (F12).");
  } catch (e) {
    console.error(e);
    setStatus("error ❌");
    setOut(`❌ Error al cargar usuarios: ${e.message}`);
  }
})();

/* ========= Botones ========= */
document.querySelector("#btnListarNombres").addEventListener("click", async () => {
  const nombres = await service.listarNombres();
  setOut("Nombres (ver consola para detalle):\n- " + nombres.join("\n- "));
});

document.querySelector("#btnBuscarBasico").addEventListener("click", async () => {
  const r = await service.mostrarInfoBasicaPorNombre();
  if (!r) return setOut("⚠️ No se encontró usuario o se canceló el prompt.");
  setOut(`Info básica:\nNombre: ${r.name}\nUsername: ${r.username}\nEmail: ${r.email}`);
});

document.querySelector("#btnBuscarDireccion").addEventListener("click", async () => {
  const r = await service.mostrarDireccionPorNombre();
  if (!r) return setOut("⚠️ No se encontró usuario o se canceló el prompt.");

  const a = r.address;
  setOut(
    `Dirección de ${r.name}:\n` +
    `street: ${a.street}\n` +
    `suite: ${a.suite}\n` +
    `city: ${a.city}\n` +
    `zipcode: ${a.zipcode}\n` +
    `geo: (${a.geo_lat}, ${a.geo_lng})`
  );
});

document.querySelector("#btnBuscarAvanzado").addEventListener("click", async () => {
  const r = await service.mostrarInfoAvanzadaPorNombre();
  if (!r) return setOut("⚠️ No se encontró usuario o se canceló el prompt.");

  setOut(
    `Info avanzada de ${r.name}:\n` +
    `Teléfono: ${r.phone}\n` +
    `Website: ${r.website}\n` +
    `Compañía:\n` +
    ` - name: ${r.company_name}\n` +
    ` - catchPhrase: ${r.company_catchPhrase}\n` +
    ` - bs: ${r.company_bs}`
  );
});

document.querySelector("#btnListarCompanias").addEventListener("click", async () => {
  const lista = await service.listarCompaniasYCatchphrase();
  setOut(
    "Compañías + catchPhrase (ver consola para tabla):\n" +
    lista.map(x => `- ${x.company} — "${x.catchPhrase}"`).join("\n")
  );
});

document.querySelector("#btnListarOrdenados").addEventListener("click", async () => {
  const nombres = await service.listarNombresOrdenadosAZ();
  setOut("Nombres ordenados (A–Z):\n- " + nombres.join("\n- "));
});

document.querySelector("#btnLimpiar").addEventListener("click", () => {
  clearOut();
  console.clear();
});