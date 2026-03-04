let Colegio = {
    Nombre: "FJC",
    Direccion: "Calle 10 #20-30",
    Estudiantes: [
        {
            Nombre: "Chayan",
            Apellido: "Valenzuela",
            Grado: 8,
            Materias: [
                {
                    Materia: "Español",
                    Profesor: "Jimena",
                    Nota: 4.5
                },
                {
                    Materia: "Fisica",
                    Profesor: "Ivan",
                    Nota: 4.3
                },
                {
                    Materia: "Ingles",
                    Profesor: "Sandra",
                    Nota: 4.7
                }
            ]
        },
        {
            Nombre: "Ximena",
            Apellido: "Sanchez",
            Grado: 9,
            Materias: [
                {
                    Materia: "Sociales",
                    Profesor: "Jhonatan",
                    Nota: 5.0
                },
                {
                    Materia: "Historia",
                    Profesor: "Jairo",
                    Nota: 4.1
                },
                {
                    Materia: "Economia",
                    Profesor: "Jesus",
                    Nota: 4.7
                }
            ]
        }
    ]
};

let Suma = 0;

Colegio.Estudiantes.forEach((Estud) => {

 Estud.Materias.forEach((Mate) => {
        Suma = Suma + Mate.Nota;
    });

    let Promedio = Suma / Estud.Materias.length;

    console.log("Estudiante:", Estud.Nombre);
    console.log("Promedio:", Promedio);
});