
// src/config/auth.js - o segredo do token vem do .env, nunca do código

// O .env fica fora do Git; o .env.example mostra os nomes que ele precisa ter.
try {
    process.loadEnvFile();
} catch (erro) {
    if (erro.code !== "ENOENT") throw erro;
}

export const SEGREDO_JWT = process.env.JWT_SEGREDO;
export const VALIDADE_TOKEN = process.env.JWT_VALIDADE ?? "2h";

if (!SEGREDO_JWT) {
    throw new Error(
        "falta o JWT_SEGREDO: copie o .env.example para .env e preencha"
    );
}
