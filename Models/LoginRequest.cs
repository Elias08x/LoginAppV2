namespace LoginApp.Models
{
    public class User
    {
        public int Id { get; set; } // Auto-increment ID
        public string Username { get; set; } = null!;
        public string Password { get; set; } = null!;
    }
}
