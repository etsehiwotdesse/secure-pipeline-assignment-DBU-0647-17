resource "aws_security_group" "web" {
  name = "web-sg"

  # INTENTIONALLY VULNERABLE: SSH open to the whole internet
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}
