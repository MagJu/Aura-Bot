const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const config = require("../../config/config.json");
const Logger = require("../../structures/Logger");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("rules")
    .setDescription("Publish the official Nocalia server rules in the rules channel")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const channel = await interaction.guild.channels.fetch(config.rules.channelId).catch(() => null);

    if (!channel || !channel.isTextBased()) {
      await interaction.reply({
        content: "❌ Could not find the rules channel. Check `rules.channelId` in config.json.",
        ephemeral: true
      });
      return;
    }

    const embed = new EmbedBuilder()
      .setColor(config.theme.primaryColor)
      .setTitle("📜 NOCALIA — SERVER RULES")
      .setDescription(
        "Welcome to the official Nocalia Discord server! Whether you're here to follow the behind-the-scenes progress, catch the latest teasers, or chat with fellow theme park enthusiasts, please abide by the following rules to keep the experience enjoyable for everyone."
      )
      .addFields(
        {
          name: "1. Respect & Courtesy",
          value:
            "**Be Kind:** Treat all community members and staff with respect. Harassment, hate speech, insults, trolling, or any form of discrimination (racism, homophobia, sexism, etc.) will result in immediate action.\n" +
            "**Keep it Apolitical:** Avoid political, religious, or overly controversial debates. We are here to share our passion for theme parks and Minecraft creation."
        },
        {
          name: "2. Channel Etiquette & Readability",
          value:
            "**Stay on Topic:** Use the appropriate channels for your messages (general chat, media, suggestions, support).\n" +
            "**No Spam:** Do not flood the chat, abuse ALL CAPS, spam mentions (@), or overuse reactions.\n" +
            "**English Only:** Please communicate in English in public channels so that everyone—including our moderation team—can understand and take part in the conversation."
        },
        {
          name: "3. Content & Intellectual Property",
          value:
            "**Keep it SFW:** Any NSFW, violent, shocking, or illegal content is strictly forbidden (this includes usernames, nicknames, avatars, and profile banners).\n" +
            "**No Unsolicited Advertising:** Self-promotion, invite links to other Discord servers, or commercial links are prohibited without prior approval from the management team.\n" +
            "**Nocalia Assets:** All teasers, screenshots, 3D models, audio tracks, and custom assets shared here are the exclusive property of Nocalia. Do not redistribute, claim, or reuse them without explicit permission."
        },
        {
          name: "4. Privacy & Voice Channels",
          value:
            "**Protect Privacy:** Never share personal or confidential information (yours or anyone else's).\n" +
            "**Voice Etiquette:** Keep voice channels friendly and welcoming. Earrape, disruptive soundboards, aggressive voice changers, or intentional background noise are not allowed."
        },
        {
          name: "5. Moderation & Discord Terms",
          value:
            "**Staff Decisions:** Please respect the decisions of the Nocalia team. If you have a question, need help, or want to report an issue, open a support ticket instead of arguing in public channels.\n" +
            "**Discord Guidelines:** Your presence on this server is subject to [Discord's Terms of Service](https://discord.com/terms) and [Community Guidelines](https://discord.com/guidelines)."
        }
      )
      .setFooter({ text: "Nocalia" });

    const msg = await channel.send({ embeds: [embed] });

    await interaction.reply({
      content: `✅ Rules published in <#${channel.id}>: ${msg.url}`,
      ephemeral: true
    });
    Logger.info(`Rules published by ${interaction.user.tag} in #${channel.name}`);
  }
};
