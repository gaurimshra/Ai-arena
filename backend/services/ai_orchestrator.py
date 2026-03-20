from backend.agents.workout_agent import generate_workout
from backend.agents.diet_agent import generate_diet
from backend.agents.women_health_agent import women_health_logic

def generate_full_plan(user_data):
    workout = generate_workout(user_data)
    diet = generate_diet(user_data)

    health = None
    if user_data.get("gender") == "female" or user_data.get("pregnant") or user_data.get("postpartum"):
        health = women_health_logic(user_data)

    return {
        "workout": workout,
        "diet": diet,
        "women_health": health
    }
