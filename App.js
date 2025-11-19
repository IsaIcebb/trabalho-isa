import Estilos from './styles/Estilos.js';
import { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, Alert } from 'react-native';
import { initDB, adicionarPessoa, listarPessoas, deletarPessoa } from './database';
import PessoaItem from './components/PessoaItem';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [rg, setRg] = useState('');
  const [pessoas, setPessoas] = useState([]);

  async function carregarPessoas() {
    const lista = await listarPessoas();
    setPessoas(lista);
  };
  
  const prepararApp = async () => {
    await initDB();
    await carregarPessoas();
  };

  async function handleAdicionar() {
    if (!nome.trim() || !email.trim() || !rg.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    await adicionarPessoa(nome, email, rg);
    setNome('');
    setEmail('');
    setRg('');
    await carregarPessoas();
  };

  async function handleDeletar(id) {
    await deletarPessoa(id);
    await carregarPessoas();
  };

  useEffect(() => {
    prepararApp();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={Estilos.safeAreaViewContainer}>
        <Text style={Estilos.textoTitulo}>
          Cadastro de Pet
        </Text>

        <View style={Estilos.camposCadastroContainer}>
          <TextInput
            placeholder="Nome do pet"
            value={nome}
            onChangeText={setNome}
            style={Estilos.campoTexto}
          />
          <TextInput
            placeholder="E-mail do tutor"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={Estilos.campoTexto}
          />
          <TextInput
            placeholder="RG do Pet"
            value={rg}
            onChangeText={setRg}
            keyboardType="numeric"
            style={Estilos.campoTexto}
          />
          <Button title="Adicionar" onPress={handleAdicionar} />
        </View>

        <FlatList
          data={pessoas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PessoaItem id={item.id} nome={item.nome} email={item.email} onDelete={handleDeletar} />
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
