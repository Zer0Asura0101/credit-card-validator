namespace BackendApi.Models
{
    public class ValidationResponse
    {
        public bool IsValid { get; set; }
        public string? Brand { get; set; }
        public string? Message { get; set; }
    }
}
