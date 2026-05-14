using System.ComponentModel.DataAnnotations;

namespace ParaForces.Models
{
    public class ContactModel
    {
        [Required] public string Name { get; set; } = "";
        [Required, EmailAddress] public string Email { get; set; } = "";
        [Required] public string Phone { get; set; } = "";
        [Required] public string Message { get; set; } = "";
        public string? Company { get; set; }
        public string? ServiceType { get; set; }
    }
}
