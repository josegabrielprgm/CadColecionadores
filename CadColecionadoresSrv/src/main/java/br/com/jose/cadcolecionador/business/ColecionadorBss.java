package br.com.jose.cadcolecionador.business;

import java.util.List;

import javax.ejb.Stateless;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.persistence.TypedQuery;
import javax.transaction.Transactional;

import br.com.jose.cadcolecionador.models.Colecionador;

@Stateless
public class ColecionadorBss {

	@PersistenceContext
	private EntityManager em;

	public void create(Colecionador colecionador) {

		em.persist(colecionador);
	}

	public Colecionador update(Colecionador colecionador) {
		em.merge(colecionador);
		return colecionador;
	}

	public List<Colecionador> getList() {

		String sql = "select o from Colecionador o order by o.nome asc";
		TypedQuery<Colecionador> query = em.createQuery(sql, Colecionador.class);
		return query.getResultList();
	}

	public Colecionador getEntity(String cpf) {
		Colecionador entity = em.find(Colecionador.class, cpf);

		return entity;
	}

	@Transactional
	public void delete(String cpf) {
		Colecionador colecionador = em.find(Colecionador.class, cpf);

		em.remove(colecionador);

	}

	public List<Colecionador> pesquisar(String cpf, String nome) {

		String jpql = "SELECT c FROM Colecionador c WHERE 1=1";

		if (cpf != null && !cpf.isBlank()) {
			jpql += " AND c.cpf = :cpf";
		}

		if (nome != null && !nome.isBlank()) {
			jpql += " AND LOWER(c.nome) LIKE LOWER(:nome)";
		}

		TypedQuery<Colecionador> query = em.createQuery(jpql, Colecionador.class);

		if (cpf != null && !cpf.isBlank()) {
			query.setParameter("cpf", cpf);
		}

		if (nome != null && !nome.isBlank()) {
			query.setParameter("nome", "%" + nome + "%");
		}

		List<Colecionador> lista = query.getResultList();

		if (lista.isEmpty()) {
			return null;
		} else {
			return lista;
		}

	}
}
