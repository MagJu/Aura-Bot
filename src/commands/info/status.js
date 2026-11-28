const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const config = require("../../config/config.json");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("status")
    .setDescription("Server status (coming soon)"),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(config.theme.primaryColor)
      .setTitle("Nocalia — Coming Soon")
      .setDescription("🚧 This feature is **coming soon**. Stay tuned!")
      .setFooter({ text: "Nocalia" });

    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};
