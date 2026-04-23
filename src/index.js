import prompt from "prompt";
import chalk from "chalk";

import promptSchemaMain from "./prompts-schema/prompt-schema-main.js";

import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";
import createEmail from "./services/email/create.js";

async function main() {
  prompt.get(promptSchemaMain, async (err, choose) => {
    if (err) console.log(err);

    if (choose.select == 1) await createQRCode();
    if (choose.select == 2) await createPassword();
    if (choose.select == 3) {
      prompt.get(
        {
          name: "nome",
          description: chalk.yellow.bold("Digite seu nome completo"),
          required: true,
        },
        async (err, result) => {
          if (err) console.log(err);
          const email = await createEmail(result.nome);
          if (email) {
            console.log(chalk.green.italic(`Email criado: ${email}`));
          }
        }
      );
    }
  });

  prompt.start();
}

main();
