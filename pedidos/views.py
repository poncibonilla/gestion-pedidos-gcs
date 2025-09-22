from rest_framework import viewsets
from rest_framework.permissions import AllowAny   # <- falta esta importación
from .models import Cliente, Producto, Pedido
from .serializers import ClienteSerializer, ProductoSerializer, PedidoSerializer

class ClienteViewSet(viewsets.ModelViewSet):
    queryset = Cliente.objects.all()
    serializer_class = ClienteSerializer
    permission_classes = [AllowAny]   # <- acceso libre

class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer
    permission_classes = [AllowAny]   # <- acceso libre

class PedidoViewSet(viewsets.ModelViewSet):
    queryset = Pedido.objects.all()
    serializer_class = PedidoSerializer
    permission_classes = [AllowAny]   # <- acceso libre
