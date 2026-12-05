import json
from django.shortcuts import render
from django.http import HttpResponse, JsonResponse

def home(requerst):
    return render(requerst, 'index.html')

def upload_data(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        name = data.get('name')

        print(name)

        return JsonResponse({'success': True, 'name': name})