# Política de segurança do Delivery
Equipe e6 versão de 01/12/2026

## 1. Objetivo
* Estas regras valem para todos os integrantes da equipe de desenvolvimento e para a Dona Ju (administradora).
* O documento define os padrões mínimos para proteger os dados dos clientes, o cardápio e os pedidos do sistema de Delivery.

## 2. Perfis e permissões
* Quem se cadastra pelo site nasce automaticamente com o perfil `cliente`.
* Apenas o perfil `admin` (Dona Ju) cria contas de `cozinha` e altera preços ou itens do cardápio.
* Cada perfil acessa apenas as rotas necessárias para sua função (princípio do menor privilégio).
* A matriz completa está em [matriz-permissoes.md](matriz-permissoes.md).

## 3. Senhas
* Toda senha deve ter no mínimo 8 caracteres.
* As senhas nunca são salvas em texto puro no banco de dados, sendo armazenadas exclusivamente como `senha_hash`.
* Nenhum integrante da equipe ou administrador pode visualizar a senha original dos usuários.

## 4. Segredos
* As senhas do banco de dados e chaves secretas ficam apenas no arquivo `.env`, que está listado no `.gitignore` desde a Aula 3.
* O repositório mantém apenas o arquivo `.env.example` com variáveis vazias ou fictícias, sem senhas reais.
* Todos os integrantes devem conferir o `git status` antes de qualquer commit para evitar o envio acidental de arquivos sensíveis.
* A credencial do GitHub deve ser removida do Windows e o logout feito no navegador ao encerrar o uso de máquinas compartilhadas.

## 5. Dados dos clientes
* O telefone e o endereço de entrega dos clientes são visíveis apenas para os perfis `cozinha` e `admin`.
* É proibido compartilhar prints, fotos ou listagens da fila de pedidos com dados pessoais de clientes em grupos de WhatsApp ou redes sociais.
* Os dados coletados são usados exclusivamente para a entrega dos pedidos, respeitando o registro de `consentimento_lgpd`.

## 6. Cópias de segurança
* Deve ser realizada uma cópia de segurança (backup) completa do banco de dados pelo menos uma vez por dia (procedimento detalhado na Aula 33).
* Os arquivos de backup não podem ser salvos no repositório público do GitHub.

## 7. Se algo der errado
* Em caso de suspeita de senha ou credencial vazada, a troca deve ser feita imediatamente e a Dona Ju deve ser avisada na hora.
* Se o site sair do ar durante o horário de funcionamento, a equipe deve verificar os logs do servidor e restaurar o serviço antes de aplicar novas atualizações.

## 8. Quem revisa e quando
* O Scrum Master da equipe é responsável por revisar e atualizar este documento ao final de cada sprint.
* Qualquer alteração nas rotas ou nos perfis do sistema exige a atualização imediata desta política e da matriz de permissões[cite: 5, 6].