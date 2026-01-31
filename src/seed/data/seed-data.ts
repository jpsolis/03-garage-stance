import * as bcrypt from 'bcrypt';

interface SeedReparacion {
    fecha_ingreso: string,
    fecha_entrega: string,
    descripcion: string,
    costo_mano_obra: number,
    imagenes?: string[],

}

interface SeedData {
    users: SeedUser[];
    reparaciones: SeedReparacion[];
    vehiculos: SeedVehiculos[];
    clientes: SeedClientes[];
    facturas: SeedFacturas[];
    taller: SeedTaller[];
}

interface SeedUser{
    email: string;
    fullName: string,
    password: string;
    roles: string[];
}

interface SeedVehiculos{
    patente: string;
    marca: string;
    modelo: string;
    año: number;
}

interface SeedClientes{
    nombre: string;
    telefono: string;
    email: string;
}

interface SeedFacturas{
    fecha_emision: string;
    monto_total: number;
}

interface SeedTaller{
    nombre: string;
    direccion: string;
    telefono: string;
}



export const initialData: SeedData  = {

    users: [
        {
            email: '123@456.com',
            fullName: 'Test Uno',
            password: bcrypt.hashSync( 'Abc123', 10),
            roles: ['admin']
        },
        {
            email: '345@678.com',
            fullName: 'Test Dos',
            password: bcrypt.hashSync( 'Abc123', 10),
            roles: ['user','super']
        },
    ],

   

    vehiculos: [
        {
            "patente": "BPRS68", 
            "marca": "Chevrolet",
            "modelo": "Captiva",
            "año": 2008,
        },
        {
            "patente": "FR7077", 
            "marca": "Volkswagen",
            "modelo": "Westfalia",
            "año": 1970,
        },
        {
            "patente": "VY6068", 
            "marca": "Renault",
            "modelo": "Laguna",
            "año": 1998,
        },
         {
            "patente": "LHBX42", 
            "marca": "Suzuki",
            "modelo": "Baleno",
            "año": 2019,
        }
    ],

     reparaciones: [
        {
            "fecha_ingreso": "2025-01-10T03:00:00.000Z",
            "fecha_entrega": "2025-10-10T03:00:00.000Z",
            "descripcion": "Reparación General",
            "costo_mano_obra": 500000,
            "imagenes": [
                "http://imagen6.jpg",
            ]
        },
        {
            "fecha_ingreso": "2025-11-26T03:00:00.000Z",
            "fecha_entrega": "2025-12-26T03:00:00.000Z",
            "descripcion": "Problema de Amortiguadores",
            "costo_mano_obra": 600000,
            "imagenes": [
                "http://imagen7.jpg",
            ]
        }
    ],

    clientes: [
        {
            "nombre": "Juan Pérez",
            "telefono": "+56 9 8765 4321",
            "email": "juan.perez@email.com"
        },
        {
            "nombre": "María González",
            "telefono": "+56 9 9123 4567",
            "email": "maria.gonzalez@email.com"
        },
         {
            "nombre": "Carlos Rojas",
            "telefono": "+56 9 9988 7766",
            "email": "carlos.rojas@email.com"
        },
         {
            "nombre": "Ana Martínez",
            "telefono": "+56 9 9456 7890",
            "email": "ana.martinez@email.com"
        },
        {
            "nombre": "Pedro Sánchez",
            "telefono": "+56 9 9345 1122",
            "email": "pedro.sanchez@email.com"
        },
        {
            "nombre": "Laura Fuentes",
            "telefono": "+56 9 9567 3344",
            "email": "laura.fuentes@email.com"
        },
        {
            "nombre": "Diego Morales",
            "telefono": "+56 9 9234 6677",
            "email": "diego.morales@email.com"
        },
        {
            "nombre": "Camila Torres",
            "telefono": "+56 9 9876 5544",
            "email": "camila.torres@email.com"
        }

    ],

    facturas: [
        {
            fecha_emision: "2025-01-10T03:00:00.000Z",
            monto_total: 350000,
        },
        {
            fecha_emision: "2025-01-23T03:00:00.000Z",
            monto_total: 100000,
        },
        {
            fecha_emision: "2025-01-15T03:00:00.000Z",
            monto_total: 650000,
        }

    ],

    taller: [
        {
            nombre: "Garage Stance",
            direccion: "Estancia La Moranina, Parcela 6",
            telefono: "+56 9 8765 4321",
        }
    ]
    
}