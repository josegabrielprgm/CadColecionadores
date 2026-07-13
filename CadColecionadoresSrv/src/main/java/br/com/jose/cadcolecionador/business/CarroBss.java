package br.com.jose.cadcolecionador.business;

import java.util.List;

import javax.ejb.Stateless;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.persistence.TypedQuery;
import javax.transaction.Transactional;

import br.com.jose.cadcolecionador.models.Carro;

@Stateless
public class CarroBss {

	@PersistenceContext
	private EntityManager em;

	public void create(Carro carro) {
		
		em.persist(carro);
	}

	public Carro update(Carro carro) {
		em.merge(carro);
		return carro;
	}

	public Carro getEntity(int id) {
		Carro entity = em.find(Carro.class, id);

		return entity;
	}

	@Transactional
	public void delete(int id) {
		Carro carro = em.find(Carro.class, id);

		em.remove(carro);

	}

	public List<Carro> pesquisar(String cpf, String placa) {

		String jpql = "SELECT c FROM Carro c WHERE 1=1";

		if (cpf != null && !cpf.isBlank()) {
			jpql += " AND c.cpf = :cpf";
		}

		if (placa != null && !placa.isBlank()) {
			jpql += " AND LOWER(c.placa) LIKE LOWER(:placa)";
		}

		TypedQuery<Carro> query = em.createQuery(jpql, Carro.class);

		if (cpf != null && !cpf.isBlank()) {
			query.setParameter("cpf", cpf);
		}

		if (placa != null && !placa.isBlank()) {
			query.setParameter("placa", "%" + placa + "%");
		}

		List<Carro> lista = query.getResultList();

		if (lista.isEmpty()) {
			return null;
		} else {
			return lista;
		}

	}

	public List<Carro> getList() {

		String sql = "select o from Carro o order by o.apelido asc";
		TypedQuery<Carro> query = em.createQuery(sql, Carro.class);
		return query.getResultList();
	}
}
