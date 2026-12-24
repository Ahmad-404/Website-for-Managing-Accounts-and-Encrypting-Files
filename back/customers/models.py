import secrets

from django.db import models

def new_token_key():
    return secrets.token_hex(20)

class Customer(models.Model):
    username= models.CharField(max_length= 250, unique= True)
    password= models.CharField(max_length= 250)
    first_name= models.CharField(max_length= 250)
    last_name= models.CharField(max_length= 250)
    
    # Django REST framework reads these two from the signed-in user.
    is_active= True
    is_authenticated= True
    
    class Meta:
        db_table= 'customers'
        
    def __str__(self) -> str:
        return self.username
    
class Token(models.Model):
    # One row for each sign-in. Logout deletes it.
    user= models.ForeignKey(Customer, on_delete= models.CASCADE)
    key= models.CharField(max_length= 40, unique= True, default= new_token_key)
    created_at= models.DateTimeField(auto_now_add= True)
    
class Social(models.Model):
    customer = models.ForeignKey(Customer, on_delete = models.DO_NOTHING)
    account = models.CharField(max_length= 250)
    username = models.CharField(max_length= 250)
    password= models.CharField(max_length= 250)
    url = models.CharField(max_length= 250)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self) -> str:
        return self.account
    
class Log(models.Model):
    social= models.ForeignKey(Social, on_delete= models.DO_NOTHING,
                              related_name= 'logs',
                              related_query_name= 'log')
    created_at= models.DateTimeField(auto_now_add = True)
    
    def __str__(self) -> str:
        return self.social.customer.username