using System.Linq;

namespace BackendApi.Services
{
    public class CreditCardValidatorService
    {
        public static bool ValidateLuhn(string cardNumber)
        {
            // Remove espaços e caracteres especiais
            cardNumber = cardNumber.Replace(" ", "").Replace("-", "");

            if (!cardNumber.All(char.IsDigit) || cardNumber.Length < 13 || cardNumber.Length > 19)
                return false;

            int soma = 0;
            bool alternar = false;

            for (int i = cardNumber.Length - 1; i >= 0; i--)
            {
                int n = int.Parse(cardNumber[i].ToString());

                if (alternar)
                {
                    n *= 2;
                    if (n > 9)
                        n -= 9;
                }

                soma += n;
                alternar = !alternar;
            }

            return soma % 10 == 0;
        }

        public static string DetectBrand(string cardNumber)
        {
            cardNumber = cardNumber.Replace(" ", "").Replace("-", "");

            if (string.IsNullOrWhiteSpace(cardNumber) || !cardNumber.All(char.IsDigit))
                return "Desconhecida";

            if (cardNumber.StartsWith("4"))
                return "Visa";

            if (cardNumber.Length >= 2 && int.TryParse(cardNumber.Substring(0, 2), out int firstTwo))
            {
                if (firstTwo >= 51 && firstTwo <= 55)
                    return "MasterCard";
            }

            if (cardNumber.Length >= 4 && int.TryParse(cardNumber.Substring(0, 4), out int firstFour))
            {
                if (firstFour >= 2221 && firstFour <= 2720)
                    return "MasterCard";
            }

            if (cardNumber.StartsWith("34") || cardNumber.StartsWith("37"))
                return "American Express";

            string[] eloPatterns = { "4011", "4312", "4389", "4514", "4576", "5041", "5067" };
            if (eloPatterns.Any(pattern => cardNumber.StartsWith(pattern)))
                return "Elo";

            if (cardNumber.StartsWith("6011") || cardNumber.StartsWith("65"))
                return "Discover";

            return "Desconhecida";
        }
    }
}
