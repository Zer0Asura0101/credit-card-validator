using Microsoft.AspNetCore.Mvc;
using BackendApi.Models;
using BackendApi.Services;

namespace BackendApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CreditCardController : ControllerBase
    {
        [HttpPost("validate")]
        public IActionResult Validate([FromBody] ValidationRequest request)
        {
            if (string.IsNullOrWhiteSpace(request?.CardNumber))
            {
                return BadRequest(new ValidationResponse
                {
                    IsValid = false,
                    Message = "Número do cartão não fornecido"
                });
            }

            bool isValid = CreditCardValidatorService.ValidateLuhn(request.CardNumber);
            string brand = CreditCardValidatorService.DetectBrand(request.CardNumber);

            return Ok(new ValidationResponse
            {
                IsValid = isValid,
                Brand = brand,
                Message = isValid ? "Cartão válido" : "Cartão inválido"
            });
        }

        [HttpPost("detect-brand")]
        public IActionResult DetectBrand([FromBody] ValidationRequest request)
        {
            if (string.IsNullOrWhiteSpace(request?.CardNumber))
            {
                return BadRequest(new { error = "Número do cartão não fornecido" });
            }

            string brand = CreditCardValidatorService.DetectBrand(request.CardNumber);
            bool isValid = CreditCardValidatorService.ValidateLuhn(request.CardNumber);

            return Ok(new
            {
                brand = brand,
                isValid = isValid,
                cardNumber = MaskCardNumber(request.CardNumber)
            });
        }

        private string MaskCardNumber(string cardNumber)
        {
            cardNumber = cardNumber.Replace(" ", "").Replace("-", "");
            if (cardNumber.Length <= 4)
                return cardNumber;
            
            return new string('*', cardNumber.Length - 4) + cardNumber.Substring(cardNumber.Length - 4);
        }
    }
}
