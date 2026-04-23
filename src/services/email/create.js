export default function gerarEmail(nome) {
    if (!nome) {
        console.log(chalk.red.italic("O nome é obrigatório para criar um email"));
        return null;
    }
    const dominios = ["gmail.com", "yahoo.com", "outlook.com", "protonmail.com"];
    const dominio = dominios[Math.floor(Math.random() * dominios.length)];
    const email = `${nome.toLowerCase().replace(/\s/g, ".")}@${dominio}`;
    return email;
}