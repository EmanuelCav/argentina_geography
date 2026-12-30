import { ImageSourcePropType } from "react-native";

import { CountryOption } from "../types/profileEdit.types";
import { SUBDIVISIONS } from "./subdivisions";

export const MAIN_LOCATION_PROFILE: CountryOption[] = [
    {
        id: "buenos_aires",
        name: "Buenos Aires",
        flag: require("../../assets/flags/Buenos Aires.png"),
        subdivision: SUBDIVISIONS.buenos_aires
    },
    {
        id: "caba",
        name: "CABA",
        flag: require("../../assets/flags/CABA.png"),
        subdivision: SUBDIVISIONS.caba
    },
    {
        id: "catamarca",
        name: "Catamarca",
        flag: require("../../assets/flags/Catamarca.png"),
        subdivision: SUBDIVISIONS.catamarca
    },
    {
        id: "chaco",
        name: "Chaco",
        flag: require("../../assets/flags/Chaco.png"),
        subdivision: SUBDIVISIONS.chaco
    },
    {
        id: "chubut",
        name: "Chubut",
        flag: require("../../assets/flags/Chubut.png"),
        subdivision: SUBDIVISIONS.chubut
    },
    {
        id: "cordoba",
        name: "Córdoba",
        flag: require("../../assets/flags/Córdoba.png"),
        subdivision: SUBDIVISIONS.cordoba
    },
    {
        id: "corrientes",
        name: "Corrientes",
        flag: require("../../assets/flags/Corrientes.png"),
        subdivision: SUBDIVISIONS.corrientes
    },
    {
        id: "entre_rios",
        name: "Entre Ríos",
        flag: require("../../assets/flags/Entre Ríos.png"),
        subdivision: SUBDIVISIONS.entre_rios
    },
    {
        id: "formosa",
        name: "Formosa",
        flag: require("../../assets/flags/Formosa.png"),
        subdivision: SUBDIVISIONS.formosa
    },
    {
        id: "jujuy",
        name: "Jujuy",
        flag: require("../../assets/flags/Jujuy.png"),
        subdivision: SUBDIVISIONS.jujuy
    },
    {
        id: "la_pampa",
        name: "La Pampa",
        flag: require("../../assets/flags/La Pampa.png"),
        subdivision: SUBDIVISIONS.la_pampa
    },
    {
        id: "la_rioja",
        name: "La Rioja",
        flag: require("../../assets/flags/La Rioja.png"),
        subdivision: SUBDIVISIONS.la_rioja
    },
    {
        id: "mendoza",
        name: "Mendoza",
        flag: require("../../assets/flags/Mendoza.png"),
        subdivision: SUBDIVISIONS.mendoza
    },
    {
        id: "misiones",
        name: "Misiones",
        flag: require("../../assets/flags/Misiones.png"),
        subdivision: SUBDIVISIONS.misiones
    },
    {
        id: "neuquen",
        name: "Neuquén",
        flag: require("../../assets/flags/Neuquén.png"),
        subdivision: SUBDIVISIONS.neuquen
    },
    {
        id: "rio_negro",
        name: "Río Negro",
        flag: require("../../assets/flags/Río Negro.png"),
        subdivision: SUBDIVISIONS.rio_negro
    },
    {
        id: "salta",
        name: "Salta",
        flag: require("../../assets/flags/Salta.png"),
        subdivision: SUBDIVISIONS.salta
    },
    {
        id: "san_juan",
        name: "San Juan",
        flag: require("../../assets/flags/San Juan.png"),
        subdivision: SUBDIVISIONS.san_juan
    },
    {
        id: "san_luis",
        name: "San Luis",
        flag: require("../../assets/flags/San Luis.png"),
        subdivision: SUBDIVISIONS.san_luis
    },
    {
        id: "santa_cruz",
        name: "Santa Cruz",
        flag: require("../../assets/flags/Santa Cruz.png"),
        subdivision: SUBDIVISIONS.santa_cruz
    },
    {
        id: "santa_fe",
        name: "Santa Fe",
        flag: require("../../assets/flags/Santa Fe.png"),
        subdivision: SUBDIVISIONS.santa_fe
    },
    {
        id: "santiago_del_estero",
        name: "Santiago del Estero",
        flag: require("../../assets/flags/Santiago del Estero.png"),
        subdivision: SUBDIVISIONS.santiago_del_estero
    },
    {
        id: "tierra_del_fuego",
        name: "Tierra del Fuego",
        flag: require("../../assets/flags/Tierra del Fuego.png"),
        subdivision: SUBDIVISIONS.tierra_del_fuego
    },
    {
        id: "tucuman",
        name: "Tucumán",
        flag: require("../../assets/flags/Tucumán.png"),
        subdivision: SUBDIVISIONS.tucuman
    },
    {
        id: "world",
        name: "World",
        flag: require("../../assets/flags/Onu.png"),
        subdivision: []
    },
]

export const MAIN_LOCATION_FLAGS: Record<string, ImageSourcePropType> = {
    "Buenos Aires": require("../../assets/flags/Buenos Aires.png"),
    CABA: require("../../assets/flags/CABA.png"),
    Catamarca: require("../../assets/flags/Catamarca.png"),
    Chaco: require("../../assets/flags/Chaco.png"),
    Chubut: require("../../assets/flags/Chubut.png"),
    Córdoba: require("../../assets/flags/Córdoba.png"),
    Corrientes: require("../../assets/flags/Corrientes.png"),
    "Entre Ríos": require("../../assets/flags/Entre Ríos.png"),
    Formosa: require("../../assets/flags/Formosa.png"),
    Jujuy: require("../../assets/flags/Jujuy.png"),
    "La Pampa": require("../../assets/flags/La Pampa.png"),
    "La Rioja": require("../../assets/flags/La Rioja.png"),
    Mendoza: require("../../assets/flags/Mendoza.png"),
    Misiones: require("../../assets/flags/Misiones.png"),
    Neuquén: require("../../assets/flags/Neuquén.png"),
    "Río Negro": require("../../assets/flags/Río Negro.png"),
    Salta: require("../../assets/flags/Salta.png"),
    "San Juan": require("../../assets/flags/San Juan.png"),
    "San Luis": require("../../assets/flags/San Luis.png"),
    "Santa Cruz": require("../../assets/flags/Santa Cruz.png"),
    "Santa Fe": require("../../assets/flags/Santa Fe.png"),
    "Santiago del Estero": require("../../assets/flags/Santiago del Estero.png"),
    "Tierra del Fuego": require("../../assets/flags/Tierra del Fuego.png"),
    Tucumán: require("../../assets/flags/Tucumán.png"),
    Argentina: require("../../assets/flags/Argentina.png"),
    World: require("../../assets/flags/Onu.png"),
}