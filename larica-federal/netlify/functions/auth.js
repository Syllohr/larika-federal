// netlify/functions/auth.js

exports.handler = async (event, context) => {
  // Liberar CORS para testes locais se necessário
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: "Método Não Permitido" };
  }

  try {
    const data = JSON.parse(event.body);
    
    // Pegamos a senha mestre direto do painel de controle do Netlify (Segurança Real)
    // Se não estiver configurada lá, usa um padrão seguro temporário
    const MASTER_PASSWORD = process.env.MASTER_SUPER_PASSWORD || "IFAL-LARICA-SUPER-2026";

    if (data.action === "verify_master") {
      if (data.password === MASTER_PASSWORD) {
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ success: true, message: "Acesso master autorizado!" })
        };
      } else {
        return {
          statusCode: 401,
          headers,
          body: JSON.stringify({ success: false, message: "Chave mestre inválida." })
        };
      }
    }

    return { statusCode: 400, headers, body: "Ação inválida" };
  } catch (error) {
    return { statusCode: 500, headers, body: error.toString() };
  }
};