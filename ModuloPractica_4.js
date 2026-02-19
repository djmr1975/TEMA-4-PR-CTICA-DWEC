var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
//-- Modulo-practica-4 --//
var ModuloPractica_4;
(function (ModuloPractica_4) {
    // ----------------------
    // Clase base: Persona
    // ----------------------
    var Persona = /** @class */ (function () {
        function Persona(apellido, nombre, sexo, edad, altura, peso) {
            this._apellido = apellido;
            this._nombre = nombre;
            this._sexo = sexo;
            this._edad = edad;
            this._altura = altura;
            this._peso = peso;
        }
        Object.defineProperty(Persona.prototype, "apellido", {
            // Getters
            get: function () { return this._apellido; },
            // Setters
            set: function (value) { this._apellido = value; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "nombre", {
            get: function () { return this._nombre; },
            set: function (value) { this._nombre = value; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "sexo", {
            get: function () { return this._sexo; },
            set: function (value) { this._sexo = value; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "edad", {
            get: function () { return this._edad; },
            set: function (value) { this._edad = value; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "altura", {
            get: function () { return this._altura; },
            set: function (value) { this._altura = value; },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "peso", {
            get: function () { return this._peso; },
            set: function (value) { this._peso = value; },
            enumerable: false,
            configurable: true
        });
        Persona.prototype.getNombreCompleto = function () {
            return "".concat(this._nombre, " ").concat(this._apellido);
        };
        return Persona;
    }());
    ModuloPractica_4.Persona = Persona;
    // ----------------------
    // Clase Estudiante
    // ----------------------
    var Estudiante = /** @class */ (function (_super) {
        __extends(Estudiante, _super);
        function Estudiante(apellido, nombre, sexo, edad, altura, peso, promocion) {
            var _this = _super.call(this, apellido, nombre, sexo, edad, altura, peso) || this;
            _this._promocion = promocion;
            return _this;
        }
        Object.defineProperty(Estudiante.prototype, "promocion", {
            get: function () { return this._promocion; },
            set: function (value) { this._promocion = value; },
            enumerable: false,
            configurable: true
        });
        return Estudiante;
    }(Persona));
    ModuloPractica_4.Estudiante = Estudiante;
    // ----------------------
    // Clase Curso
    // ----------------------
    var Curso = /** @class */ (function () {
        function Curso(materia) {
            this._materia = materia;
        }
        Object.defineProperty(Curso.prototype, "materia", {
            get: function () { return this._materia; },
            set: function (value) { this._materia = value; },
            enumerable: false,
            configurable: true
        });
        return Curso;
    }());
    ModuloPractica_4.Curso = Curso;
    // ----------------------
    // Clase Formador
    // ----------------------
    var Formador = /** @class */ (function (_super) {
        __extends(Formador, _super);
        function Formador(apellido, nombre, sexo, edad, altura, peso, cursosIniciales) {
            if (cursosIniciales === void 0) { cursosIniciales = []; }
            var _this = _super.call(this, apellido, nombre, sexo, edad, altura, peso) || this;
            _this._listaDeCursos = [];
            _this._listaDeCursos = cursosIniciales;
            return _this;
        }
        Object.defineProperty(Formador.prototype, "listaDeCursos", {
            get: function () {
                return __spreadArray([], this._listaDeCursos, true);
            },
            set: function (cursos) {
                this._listaDeCursos = __spreadArray([], cursos, true);
            },
            enumerable: false,
            configurable: true
        });
        Formador.prototype.aniadirCurso = function (curso) {
            this._listaDeCursos.push(curso);
        };
        Formador.prototype.mostrarListaDeCursos = function () {
            if (this._listaDeCursos.length === 0) {
                console.log("  (no imparte cursos actualmente)");
                return;
            }
            this._listaDeCursos.forEach(function (curso) {
                console.log("  - ".concat(curso.materia));
            });
        };
        // Método Mostrar //
        Formador.prototype.mostrar = function () {
            console.log("Yo, ".concat(this.getNombreCompleto(), ", ense\u00F1o cursos de:"));
            this.mostrarListaDeCursos();
        };
        return Formador;
    }(Persona));
    ModuloPractica_4.Formador = Formador;
})(ModuloPractica_4 || (ModuloPractica_4 = {}));
// ────────────────────────────────────────────────
//                ZONA DE EJECUCIÓN
// ────────────────────────────────────────────────
function main() {
    var cursoJava = new ModuloPractica_4.Curso("Java");
    var cursoJavaScript = new ModuloPractica_4.Curso("JavaScript");
    var formador = new ModuloPractica_4.Formador("Martínez Rodríguez", // corregí la tilde y formato
    "Diego José", "Masculino", 50, 1.70, 80, [cursoJava, cursoJavaScript]);
    formador.mostrar();
    console.log("\nDatos completos del formador:");
    console.log("Nombre: ".concat(formador.nombre));
    console.log("Apellidos: ".concat(formador.apellido));
    console.log("Edad: ".concat(formador.edad, " a\u00F1os"));
    console.log("Cursos impartidos: ".concat(formador.listaDeCursos.length));
}
// Ejecutar si este es el módulo principal (versión más compatible)
if (typeof require !== 'undefined' && require.main === module.exports) {
    main();
}
else if (typeof process !== 'undefined' && process.argv[1] === __filename) {
    main();
}
