variable "subnet_id" {
  type        = string
  description = "Private subnet for the web interface"
}

resource "aws_security_group" "web" {
  name        = "web-sg"
  description = "SSH from the internal network only"

  ingress {
    description = "SSH from inside the VPC"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/16"]
  }
}

resource "aws_network_interface" "web" {
  subnet_id       = var.subnet_id
  security_groups = [aws_security_group.web.id]
}
