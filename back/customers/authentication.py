from rest_framework.authentication import TokenAuthentication
from .models import Token

class CustomerTokenAuthentication(TokenAuthentication):
    # Reads "Authorization: Token <key>" and finds the customer who owns the key.
    model= Token
