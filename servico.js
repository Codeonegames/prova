
import Livros from './dados.js';

export function listarLivros() {
    return Livros;
}

export function buscarLivroPorId(id) {
    return Livros.find(u => u.id ===id);
}

export function buscarLivroPorAutor(autor) {
    if (!autor) return[];
    const Autor = autor.toLowerCase();
    return Livros.filter(u => u.autor.toLowerCase().includes(Autor));
}

export function buscarLivroPorAno(anoPublicacao) {
    if (!anoPublicacao) return [];
    const Ano = anoPublicacao.toUpperCase();
    return Livros.filter(u => u.anoPublicacao.toUpperCase().includes(Ano));
}

