from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('incidents', '0008_damage_order_archived'),
    ]

    operations = [
        migrations.AddField(
            model_name='damage',
            name='improvement_walkway',
            field=models.IntegerField(default=0),
        ),
        migrations.AlterField(
            model_name='damage',
            name='area_state',
            field=models.CharField(blank=True, default='', max_length=255),
        ),
    ]
