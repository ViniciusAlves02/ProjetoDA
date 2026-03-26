import { ScrollView, StyleSheet } from "react-native";
import Header from "../components/Header";
import OccurrenceCard from "../components/OccurrenceCard";
import { colors, spacing } from "../styles/theme";

export default function ListaOcorrenciasScreen(){
    return (
        <ScrollView contentContainerStyle = {styles.container}>
            <Header titulo="Lista de Ocorrencias" subtitulo="Exemplos Iniciais"/>
            <OccurrenceCard
                titulo="Buraco na rua"
                descricao="Fora encontrado na rua um buraco que poderá causar danos XXXXXXX"
                local="Bairros"/>

            <OccurrenceCard
                titulo="Adutora vazando"
                descricao="Fora encontrado na rua uma adutora derramando agua"
                local="Bairros"/>

            <OccurrenceCard
                titulo="Lixo Acumulado"
                descricao="Fora encontrado muito lixo na rua, ocasionando fortes odores"
                local="Bairros"/>

            <OccurrenceCard
                titulo="Acidente"
                descricao="Os buracos ocasionaram um acidente"
                local="Bairros"/>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: colors.background,
        padding: spacing.lg,
        flexGrow: 1
    }
});